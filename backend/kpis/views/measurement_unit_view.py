from drf_spectacular.utils import OpenApiResponse, extend_schema, extend_schema_view
from rest_framework import viewsets

from kpis.selectors.measurement_unit_selectors import measurement_unit_list
from kpis.serializers import MeasurementUnitSerializer


@extend_schema_view(
    list=extend_schema(
        tags=['Measurement Units'],
        summary='List all measurement units',
        description='Retrieve a list of all available measurement units (e.g., percentage, count, ratio).',
        responses={
            200: OpenApiResponse(
                response=MeasurementUnitSerializer(many=True),
                description='List of measurement units retrieved successfully',
            )
        },
    ),
    create=extend_schema(
        tags=['Measurement Units'],
        summary='Create a measurement unit',
        description='Create a new measurement unit for use with KPIs.',
        request=MeasurementUnitSerializer,
        responses={
            201: OpenApiResponse(
                response=MeasurementUnitSerializer, description='Measurement unit created successfully'
            ),
            400: OpenApiResponse(description='Validation error'),
        },
    ),
    retrieve=extend_schema(
        tags=['Measurement Units'],
        summary='Retrieve a measurement unit',
        description='Get details of a specific measurement unit by its ID.',
        responses={
            200: OpenApiResponse(
                response=MeasurementUnitSerializer, description='Measurement unit details retrieved successfully'
            ),
            404: OpenApiResponse(description='Measurement unit not found'),
        },
    ),
    update=extend_schema(
        tags=['Measurement Units'],
        summary='Update a measurement unit',
        description='Fully update an existing measurement unit.',
        request=MeasurementUnitSerializer,
        responses={
            200: OpenApiResponse(
                response=MeasurementUnitSerializer, description='Measurement unit updated successfully'
            ),
            404: OpenApiResponse(description='Measurement unit not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    ),
    partial_update=extend_schema(
        tags=['Measurement Units'],
        summary='Partially update a measurement unit',
        description='Partially update an existing measurement unit. Only provided fields will be updated.',
        request=MeasurementUnitSerializer,
        responses={
            200: OpenApiResponse(
                response=MeasurementUnitSerializer, description='Measurement unit updated successfully'
            ),
            404: OpenApiResponse(description='Measurement unit not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    ),
    destroy=extend_schema(
        tags=['Measurement Units'],
        summary='Delete a measurement unit',
        description='Remove a measurement unit from the system.',
        responses={
            204: OpenApiResponse(description='Measurement unit deleted successfully'),
            404: OpenApiResponse(description='Measurement unit not found'),
        },
    ),
)
class MeasurementUnitViewSet(viewsets.ModelViewSet):
    queryset = measurement_unit_list()
    serializer_class = MeasurementUnitSerializer
