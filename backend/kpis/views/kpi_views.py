from drf_spectacular.utils import OpenApiParameter, OpenApiResponse, extend_schema
from kpis.selectors.kpi_selectors import get_all_kpis_calculated, get_kpi_by_code, kpi_list
from kpis.serializers.kpi_serializer import (
    KPICalculatedOutputSerializer,
    KPICapabilityUpdateSerializer,
    KPIInputSerializer,
    KPIOutputSerializer,
)
from kpis.services.kpi_service import (
    add_capabilities_to_kpi,
    create_kpi,
    delete_kpi,
    remove_capabilities_from_kpi,
    update_kpi,
)
from rest_framework.response import Response
from rest_framework.views import APIView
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
            instance=kpi,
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


class KPICapabilityAddAPIView(APIView):
    """
    Incrementally add capabilities to a KPI.
    Does NOT remove any existing capabilities.
    """

    @extend_schema(
        tags=['KPIs'],
        summary='Add capabilities to a KPI',
        description=(
            'Add one or more capabilities to a KPI without affecting existing ones. '
            'Already-attached capabilities are silently ignored (idempotent).'
        ),
        request=KPICapabilityUpdateSerializer,
        responses={
            200: OpenApiResponse(response=KPIOutputSerializer, description='Capabilities added successfully'),
            400: OpenApiResponse(description='Validation error - invalid or inactive capability codes'),
            404: OpenApiResponse(description='KPI not found'),
        },
    )
    def post(self, request, code: str):
        kpi = get_kpi_by_code(code=code)
        if not kpi:
            return ErrorResponse.not_found('KPI', code)

        serializer = KPICapabilityUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        kpi = add_capabilities_to_kpi(
            kpi=kpi,
            capabilities=serializer.validated_data['capability_codes'],
        )
        return Response(KPIOutputSerializer(kpi).data)


class KPICapabilityRemoveAPIView(APIView):
    """
    Incrementally remove capabilities from a KPI.
    Does NOT affect capabilities not in the provided list.
    """

    @extend_schema(
        tags=['KPIs'],
        summary='Remove capabilities from a KPI',
        description=(
            'Remove one or more capabilities from a KPI without affecting the rest. '
            'Capabilities not currently attached are silently ignored (idempotent).'
        ),
        request=KPICapabilityUpdateSerializer,
        responses={
            200: OpenApiResponse(response=KPIOutputSerializer, description='Capabilities removed successfully'),
            400: OpenApiResponse(description='Validation error - invalid or inactive capability codes'),
            404: OpenApiResponse(description='KPI not found'),
        },
    )
    def post(self, request, code: str):
        kpi = get_kpi_by_code(code=code)
        if not kpi:
            return ErrorResponse.not_found('KPI', code)

        serializer = KPICapabilityUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        kpi = remove_capabilities_from_kpi(
            kpi=kpi,
            capabilities=serializer.validated_data['capability_codes'],
        )
        return Response(KPIOutputSerializer(kpi).data)


class KPICalculatedListAPIView(APIView):
    """
    Return all KPIs with their calculated values per academic term.
    Optional ?term_id query param narrows the calculation to a single term.
    """

    @extend_schema(
        tags=['KPIs'],
        summary='List all KPIs with calculated values',
        description=(
            'Returns every KPI\'s metadata together with a nested "values" list '
            'computed by the formula engine. Pass ?term_id=<uuid> to restrict '
            'results to a single academic term.'
        ),
        parameters=[
            OpenApiParameter(
                name='term_id',
                type=str,
                location=OpenApiParameter.QUERY,
                required=False,
                description='UUID of the academic term to filter calculations.',
            )
        ],
    )
    def get(self, request):
        term_id = request.query_params.get('term_id')

        calculated_kpis = get_all_kpis_calculated(term_id=term_id)

        for item in calculated_kpis:
            item.kpi.values = item.values

        serializer = KPICalculatedOutputSerializer([item.kpi for item in calculated_kpis], many=True)
        return Response(serializer.data)
