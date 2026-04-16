from django.shortcuts import get_object_or_404
from drf_spectacular.utils import OpenApiParameter, extend_schema
from kpis.calculation_package.calc_service import calculate_kpi
from kpis.models.kpi_model import KPI
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView


class CalculateKPIValueAPIView(APIView):
    @extend_schema(
        tags=['Calculate KPI Value'],
        summary='Calculate KPI value',
        description='Calculate the value of a Key Performance Indicator (KPI) based on observations and formula.',
        parameters=[
            OpenApiParameter(
                name='term-id',
                type=str,
                location='query',
                required=False,
                description='The ID of the term to calculate the KPI value for.',
            )
        ],
    )
    def get(self, request, kpi_code: str):

        kpi = get_object_or_404(KPI, code=kpi_code)

        results = calculate_kpi(kpi.formula, request.query_params.get('term-id'))

        if not results:
            raise ValidationError(f"No observations found for KPI '{kpi.code}'")

        return Response(results)
