from django.core.exceptions import ValidationError
from django.http import Http404
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, OpenApiResponse, extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from kpis.models.academic_term_model import AcademicTerm
from kpis.selectors.kpi_selectors import get_kpi_by_code
from kpis.serializers.kpi_serializer import TargetOutputSerializer
from kpis.services.calculation_service import calculate_kpi_value
from utils.responses import ErrorResponse


class KPICalculationView(APIView):
    """
    Calculate KPI value based on observations for a specific academic term.

    Query Parameters:
        academic_term (str): Name of the academic term (required)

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
- `academic-term`: The name of the academic term (e.g., "fall-2024", "spring-2025")

**Response includes:**
- KPI name and code
- Calculated value
- Target information (if configured)
- Academic term context
        """,
        parameters=[
            OpenApiParameter(
                name='academic-term',
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
                required=True,
                description='Name of the academic term for which to calculate the KPI value',
            )
        ],
        responses={
            200: OpenApiResponse(
                description='KPI value calculated successfully',
                examples=[
                    {
                        'kpi_name': 'Student Retention Rate',
                        'kpi_code': 'KPI-001',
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
        # Validate academic_term parameter
        academic_term_name = request.query_params.get('academic-term')
        if not academic_term_name:
            return ErrorResponse.bad_request(
                "Missing required query parameter: 'academic-term'",
                details={'parameter': 'academic-term', 'required': True},
            )

        try:
            # Verify KPI exists
            kpi = get_kpi_by_code(kpi_code)
            if not kpi:
                return ErrorResponse.not_found('KPI', kpi_code)

            # Verify academic term exists
            try:
                AcademicTerm.objects.get(name=academic_term_name.lower())
            except AcademicTerm.DoesNotExist:
                return ErrorResponse.not_found('Academic term', academic_term_name)

            # Calculate KPI value
            value = calculate_kpi_value(kpi_code, academic_term_name)

            # Get target data if available
            kpi_target_data = None
            if hasattr(kpi, 'target') and kpi.target:
                target_serializer = TargetOutputSerializer(kpi.target)
                kpi_target_data = target_serializer.data

            return Response(
                {
                    'kpi_name': kpi.name,
                    'kpi_code': kpi_code,
                    'academic_term': academic_term_name,
                    'value': value,
                    'kpi_target': kpi_target_data,
                    'status': 'success',
                },
                status=status.HTTP_200_OK,
            )

        except ValidationError as e:
            # Handle calculation validation errors (missing observations, invalid formula, etc.)
            # ValidationError can have messages in different formats
            if hasattr(e, 'message_dict'):
                error_message = str(e.message_dict)
            elif hasattr(e, 'messages'):
                error_message = ', '.join(e.messages)
            else:
                error_message = str(e)

            return ErrorResponse.validation_error(
                error_message, field_errors={'kpi_code': kpi_code, 'academic_term': academic_term_name}
            )
        except Http404:
            return ErrorResponse.not_found('KPI', kpi_code)
        except Exception as e:
            # Log unexpected errors for debugging
            import logging

            logger = logging.getLogger(__name__)
            logger.error(
                f'Unexpected error calculating KPI {kpi_code} for term {academic_term_name}: {str(e)}', exc_info=True
            )
            return ErrorResponse.server_error('Failed to calculate KPI value', details=str(e))
