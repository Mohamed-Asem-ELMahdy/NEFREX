from django.core.exceptions import ValidationError
from django.http import Http404
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, OpenApiResponse, extend_schema
from kpis.selectors.kpi_selectors import get_kpi_by_code
from kpis.serializers.kpi_serializer import TargetOutputSerializer
from kpis.services.calculation_service import calculate_kpi_value
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from utils.responses import ErrorResponse


class KPICalculationView(APIView):
    """
    Calculate KPI value based on observations for a specific academic term.

    Query Parameters:
        academic-term-id (UUID): ID of the academic term (required)

    Returns:
        200: Calculated KPI value with metadata
        400: Validation error (missing parameter, missing observations, invalid formula)
        404: KPI or academic term not found
        500: Server error
    """

    @extend_schema(
        tags=['KPI Calculations'],
        summary='Calculate KPI value',
        description="""
Calculate the value of a KPI for a specific academic term.

This endpoint retrieves all observations linked to the specified KPI for the given academic term
and applies the KPI's formula to compute the final value.

**Required Query Parameter:**
- `academic-term-id`: The UUID of the academic term (e.g., `\"3fa85f64-5717-4562-b3fc-2c963f66afa6\"`)

**Response includes:**
- KPI name and code
- Calculated value
- Target information (if configured)
- Academic term context
        """,
        parameters=[
            OpenApiParameter(
                name='academic-term-id',
                type=OpenApiTypes.UUID,
                location=OpenApiParameter.QUERY,
                required=True,
                description='UUID of the academic term for which to calculate the KPI value',
            )
        ],
        responses={
            200: OpenApiResponse(
                description='KPI value calculated successfully',
                examples=[
                    {
                        'kpi_name': 'student retention rate',
                        'kpi_code': 'KPI-001',
                        'academic_term_id': '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                        'academic_term': 'fall-2024',
                        'value': 85.5,
                        'kpi_target': {'minimum': 80, 'target': 90, 'stretch': 95},
                        'status': 'success',
                    }
                ],
            ),
            400: OpenApiResponse(
                description='Validation error - missing parameter, missing observations, or invalid formula'
            ),
            404: OpenApiResponse(description='KPI or academic term not found'),
            500: OpenApiResponse(description='Server error during calculation'),
        },
    )
    def get(self, request, kpi_code):
        # Validate academic_term_id parameter
        academic_term_id = request.query_params.get('academic-term-id')
        if not academic_term_id:
            return ErrorResponse.bad_request(
                "Missing required query parameter: 'academic-term-id'",
                details={'parameter': 'academic-term-id', 'required': True},
            )

        try:
            # Verify KPI exists
            kpi = get_kpi_by_code(kpi_code)
            if not kpi:
                return ErrorResponse.not_found('KPI', kpi_code)

            # Calculate KPI value (service handles academic term lookup internally)
            value = calculate_kpi_value(kpi_code, academic_term_id)

            # Get target data if available
            kpi_target_data = None
            if hasattr(kpi, 'target') and kpi.target:
                target_serializer = TargetOutputSerializer(kpi.target)
                kpi_target_data = target_serializer.data

            return Response(
                {
                    'kpi_name': kpi.name_english,
                    'kpi_code': kpi_code,
                    'academic_term_id': academic_term_id,
                    'value': value,
                    'kpi_target': kpi_target_data,
                    'status': 'success',
                },
                status=status.HTTP_200_OK,
            )

        except ValidationError as e:
            # Handle calculation validation errors (missing observations, invalid formula, etc.)
            if hasattr(e, 'message_dict'):
                error_message = str(e.message_dict)
            elif hasattr(e, 'messages'):
                error_message = ', '.join(e.messages)
            else:
                error_message = str(e)

            return ErrorResponse.validation_error(
                error_message, field_errors={'kpi_code': kpi_code, 'academic_term_id': academic_term_id}
            )
        except Http404:
            return ErrorResponse.not_found('KPI or Academic term', f'{kpi_code} / {academic_term_id}')
        except Exception as e:
            import logging

            logger = logging.getLogger(__name__)
            logger.error(
                f'Unexpected error calculating KPI {kpi_code} for term id {academic_term_id}: {str(e)}', exc_info=True
            )
            return ErrorResponse.server_error('Failed to calculate KPI value', details=str(e))
