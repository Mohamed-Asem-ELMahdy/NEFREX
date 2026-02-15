from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from kpis.selectors.kpi_selectors import get_kpi_by_code, kpi_list
from kpis.serializers.kpi_serializer import (
    KPIInputSerializer,
    KPIOutputSerializer,
)
from kpis.services.kpi_service import create_kpi, delete_kpi, update_kpi
from utils.responses import ErrorResponse, SuccessResponse


class KPIListCreateAPIView(APIView):
    """
    List all KPIs or create a new KPI.
    """

    @extend_schema(
        tags=['KPIs'],
        summary='List all KPIs',
        description='Retrieve a list of all Key Performance Indicators in the system.',
        responses={
            200: OpenApiResponse(
                response=KPIOutputSerializer(many=True), description='List of KPIs retrieved successfully'
            )
        },
    )
    def get(self, request):
        """Get all KPIs."""
        kpis = kpi_list()
        serializer = KPIOutputSerializer(kpis, many=True)
        return Response(serializer.data)

    @extend_schema(
        tags=['KPIs'],
        summary='Create a new KPI',
        description='Create a new Key Performance Indicator with the specified details including formula, measurement unit, and associated observations.',
        request=KPIInputSerializer,
        responses={
            201: OpenApiResponse(response=KPIOutputSerializer, description='KPI created successfully'),
            400: OpenApiResponse(description='Validation error - invalid data provided'),
        },
    )
    def post(self, request):
        """Create a new KPI."""
        serializer = KPIInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        kpi = create_kpi(**serializer.validated_data)
        return SuccessResponse.created(KPIOutputSerializer(kpi).data, message=f"KPI '{kpi.code}' created successfully")


class KPIDetailAPIView(APIView):
    """
    Retrieve, update, or delete a specific KPI by code.
    """

    @extend_schema(
        tags=['KPIs'],
        summary='Retrieve a KPI',
        description='Get detailed information about a specific KPI by its unique code.',
        responses={
            200: OpenApiResponse(response=KPIOutputSerializer, description='KPI details retrieved successfully'),
            404: OpenApiResponse(description='KPI not found'),
        },
    )
    def get(self, request, code: str):
        """Get a specific KPI by code."""
        kpi = get_kpi_by_code(code=code)
        if not kpi:
            return ErrorResponse.not_found('KPI', code)

        return Response(KPIOutputSerializer(kpi).data)

    @extend_schema(
        tags=['KPIs'],
        summary='Update a KPI',
        description='Partially update an existing KPI. Only provided fields will be updated.',
        request=KPIInputSerializer,
        responses={
            200: OpenApiResponse(response=KPIOutputSerializer, description='KPI updated successfully'),
            404: OpenApiResponse(description='KPI not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def patch(self, request, code: str):
        """Partially update a KPI."""
        kpi = get_kpi_by_code(code=code)
        if not kpi:
            return ErrorResponse.not_found('KPI', code)

        serializer = KPIInputSerializer(
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)

        kpi = update_kpi(kpi=kpi, **serializer.validated_data)
        return Response(KPIOutputSerializer(kpi).data)

    @extend_schema(
        tags=['KPIs'],
        summary='Delete a KPI',
        description='Remove a KPI from the system. This action cannot be undone.',
        responses={
            204: OpenApiResponse(description='KPI deleted successfully'),
            404: OpenApiResponse(description='KPI not found'),
        },
    )
    def delete(self, request, code: str):
        """Delete a KPI."""
        kpi = get_kpi_by_code(code=code)
        if not kpi:
            return ErrorResponse.not_found('KPI', code)

        delete_kpi(kpi=kpi)
        return SuccessResponse.deleted('KPI', code)
