from rest_framework.response import Response
from rest_framework.views import APIView

from tasks.models import Task
from tasks.selectors import get_task_by_id
from tasks.serializers import TaskTraceSerializer


class TaskTracesView(APIView):
    def get(self, request, pk):
        try:
            task = get_task_by_id(pk)
            traces = task.traces.all().order_by('-updated_at')
            serializer = TaskTraceSerializer(traces, many=True)
            return Response(serializer.data)
        except Task.DoesNotExist:
            return Response({'detail': f'Task with id {pk} does not exist.'}, status=404)
