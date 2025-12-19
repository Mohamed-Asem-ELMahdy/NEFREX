from rest_framework import serializers
from datetime import date

from criterion_module.models.kpi import KPI
from criterion_module.serializers.base_uuid_model_serializer import BaseUUIDModelSerializer
from criterion_module.serializers.measurement_unit_serializer import MeasurementUnitSerializer


class KPISerializer(BaseUUIDModelSerializer):
    class Meta:
        model = KPI
        fields = "__all__"
        read_only_fields = ("id", "actual_value")