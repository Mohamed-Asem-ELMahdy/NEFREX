from core.enums import TaskStatus
from django.core.exceptions import ImproperlyConfigured
from django.db.models import Count, Q
from django.urls import reverse
from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from tasks.dtos import TaskFilterDTO
from tasks.models import Task
from tasks.selectors import get_task_by_id, get_tasks_list
from tasks.serializers import TaskCreateSerializer, TaskDetailSerializer, TaskQueryFilterSerializer
from tasks.services import create_task, delete_task, update_task


class TaskFilterMixin:
    def get_filter_dto(self, request) -> TaskFilterDTO:
        filter_serializer = TaskQueryFilterSerializer(data=request.query_params)
        filter_serializer.is_valid(raise_exception=True)
        validated_data = filter_serializer.validated_data
        assert isinstance(validated_data, dict)
        return TaskFilterDTO(**validated_data)


class TasksView(TaskFilterMixin, APIView):
    """
    View for handling tasks-related operations.
    """

    serializer_classes = {
        'get': TaskDetailSerializer,
        'post': TaskCreateSerializer,
        'detail': TaskDetailSerializer,
    }

    def get_serializer_class(self, method):
        serializer_class = self.serializer_classes.get(method, TaskDetailSerializer)
        if not serializer_class:
            raise ImproperlyConfigured(f'No serializer configured for method {method}')
        return serializer_class

    @extend_schema(
        tags=['Tasks'],
        summary='List all tasks',
        description='Retrieve a list of all tasks in the system.',
        parameters=[TaskQueryFilterSerializer],
        responses={
            200: OpenApiResponse(
                response=serializer_classes['get'](many=True), description='List of tasks retrieved successfully'
            )
        },
    )
    def get(self, request):
        filter_dto = self.get_filter_dto(request)
        tasks_qs = get_tasks_list(filter=filter_dto)

        status_counts = tasks_qs.aggregate(
            **{status.label.lower(): Count('id', filter=Q(status=status.value)) for status in TaskStatus}
        )

        if filter_dto.include_traces:
            from tracing.selectors.trace import prefetch_traces_for_objects

            tasks_iterable = prefetch_traces_for_objects(tasks_qs, object_type_name='task')
        else:
            tasks_iterable = tasks_qs

        serializer_class = self.get_serializer_class('get')
        serializer = serializer_class(tasks_iterable, context={'include_traces': filter_dto.include_traces}, many=True)

        return Response(
            {
                'results': serializer.data,
                'status_counts': status_counts,
            }
        )

    @extend_schema(
        tags=['Tasks'],
        summary='Create a new task',
        description=(
            'Create a new task with the provided data.\n\nRequired body fields: `assigned_to`, `assigned_by`.'
        ),
        request=serializer_classes['post'],
        responses={
            201: OpenApiResponse(response=serializer_classes['detail'], description='Task created successfully'),
            400: OpenApiResponse(description='Invalid data provided'),
        },
    )
    def post(self, request):
        if not request.data:
            return Response({'error': 'No data provided'}, status=400)

        serializer = self.get_serializer_class('post')(data=request.data)

        if not serializer.is_valid():
            return Response({'error': 'Invalid data', 'details': serializer.errors}, status=400)

        task = create_task(serializer.validated_data)
        read_serializer = self.get_serializer_class('detail')(task)
        task_path = reverse('task-detail', kwargs={'pk': task.id})
        task_uri = request.build_absolute_uri(task_path)
        return Response(data=read_serializer.data, status=201, headers={'Location': task_uri})


class TaskDetailView(TaskFilterMixin, APIView):
    serializer_classes = {
        'get': TaskDetailSerializer,
        'patch': TaskDetailSerializer,
    }

    def get_serializer_class(self, method):
        serializer_class = self.serializer_classes.get(method, TaskDetailSerializer)
        if not serializer_class:
            raise ImproperlyConfigured(f'No serializer configured for method {method}')
        return serializer_class

    @extend_schema(
        tags=['Tasks'],
        summary='Get task by id',
        description='Retrieve a single task by its id.',
        responses={
            200: OpenApiResponse(response=TaskDetailSerializer, description='Task retrieved successfully'),
            404: OpenApiResponse(description='Task not found'),
        },
    )
    def get(self, request, pk):
        filter_dto = self.get_filter_dto(request)

        try:
            task = get_task_by_id(pk, filter=filter_dto)
        except Task.DoesNotExist:
            return Response({'error': f'Task with id {pk} does not exist'}, status=404)

        serializer = self.get_serializer_class('get')(task, context={'include_traces': filter_dto.include_traces})

        return Response({'data': serializer.data}, status=200)

    @extend_schema(
        tags=['Tasks'],
        summary='Update task by id',
        description='Partially update a task by its id.',
        request=TaskDetailSerializer,
        responses={
            200: OpenApiResponse(description='Task updated successfully'),
            400: OpenApiResponse(description='Invalid data provided'),
            404: OpenApiResponse(description='Task not found'),
        },
    )
    def patch(self, request, pk):
        serializer = self.get_serializer_class('patch')(data=request.data, partial=True)

        if not serializer.is_valid():
            return Response({'error': 'Invalid data', 'details': serializer.errors}, status=400)
        try:
            updated_task, is_updated = update_task(task_id=pk, data=serializer.validated_data)
        except Task.DoesNotExist:
            return Response({'error': f'Task with id {pk} does not exist'}, status=404)

        serializer = self.get_serializer_class('get')(updated_task)
        return Response({'data': serializer.data}, status=200)

    @extend_schema(
        tags=['Tasks'],
        summary='Delete task by id',
        description='Delete a task by its id.',
        responses={
            204: OpenApiResponse(description='Task deleted successfully'),
            404: OpenApiResponse(description='Task not found'),
        },
    )
    def delete(self, request, pk):
        try:
            delete_task(task_id=pk)
        except Task.DoesNotExist:
            return Response({'error': f'Task with id {pk} does not exist'}, status=404)

        return Response({'message': 'Task deleted successfully'}, status=204)
