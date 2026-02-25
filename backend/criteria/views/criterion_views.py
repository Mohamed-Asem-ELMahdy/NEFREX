from criteria.selectors.criterion_selectors import criterion_list, get_criterion_by_code
from criteria.serializers import CriterionInputSerializer, CriterionOutputSerializer
from criteria.service.criterion_service import create_criterion, delete_criterion, update_criterion
from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView


class CriterionListCreateAPI(APIView):
    """
    API endpoint for listing and creating criteria.
    """

    @extend_schema(
        tags=['Criteria'],
        summary='List all criteria',
        description='Retrieve a list of all criteria in the system. Criteria are used to organize and categorize KPIs.',
        responses={
            200: OpenApiResponse(
                response=CriterionOutputSerializer(many=True), description='List of criteria retrieved successfully'
            )
        },
    )
    def get(self, request):
        criterions = criterion_list()
        data = CriterionOutputSerializer(criterions, many=True).data
        return Response(data)

    @extend_schema(
        tags=['Criteria'],
        summary='Create a new criterion',
        description='Create a new criterion for organizing KPIs. Each criterion has a unique code and name.',
        request=CriterionInputSerializer,
        responses={
            201: OpenApiResponse(response=CriterionOutputSerializer, description='Criterion created successfully'),
            400: OpenApiResponse(description='Validation error - invalid data provided'),
        },
    )
    def post(self, request):
        serializer = CriterionInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)  # Returns clean 400 errors to frontend

        instance = create_criterion(**serializer.validated_data)
        return Response(CriterionOutputSerializer(instance).data, status=status.HTTP_201_CREATED)


class CriterionDetailAPI(APIView):
    """
    API endpoint for retrieving, updating, and deleting a specific criterion.
    """

    @extend_schema(
        tags=['Criteria'],
        summary='Retrieve a criterion',
        description='Get detailed information about a specific criterion by its unique code.',
        responses={
            200: OpenApiResponse(
                response=CriterionOutputSerializer, description='Criterion details retrieved successfully'
            ),
            404: OpenApiResponse(description='Criterion not found'),
        },
    )
    def get(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)
        return Response(CriterionOutputSerializer(instance).data)

    @extend_schema(
        tags=['Criteria'],
        summary='Update a criterion',
        description='Partially update an existing criterion. Only provided fields will be updated.',
        request=CriterionInputSerializer,
        responses={
            200: OpenApiResponse(response=CriterionOutputSerializer, description='Criterion updated successfully'),
            404: OpenApiResponse(description='Criterion not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def patch(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = CriterionInputSerializer(instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        updated_instance = update_criterion(instance=instance, data=serializer.validated_data)
        return Response(CriterionOutputSerializer(updated_instance).data)

    @extend_schema(
        tags=['Criteria'],
        summary='Delete a criterion',
        description='Remove a criterion from the system. This action cannot be undone.',
        responses={
            204: OpenApiResponse(description='Criterion deleted successfully'),
            404: OpenApiResponse(description='Criterion not found'),
        },
    )
    def delete(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)

        delete_criterion(instance=instance)
        return Response({'details': 'Criterion Deleted Successfully'}, status=status.HTTP_204_NO_CONTENT)
