from kpis.models.kpi_model import KPI
from rest_framework import serializers


class KPIOrganizationSerializer(serializers.Serializer):
    kpi_code = serializers.SlugRelatedField(
        slug_field='code',
        queryset=KPI.objects.all(),
        many=True,
        required=True,
    )
