from rest_framework import serializers
from decimal import Decimal

from criterion_module.models.target import Target
from criterion_module.serializers.base_uuid_model_serializer import BaseUUIDModelSerializer
from criterion_module.serializers.kpi_serializer import KPISerializer


class TargetSerializer(BaseUUIDModelSerializer):
    kpi = KPISerializer(read_only=True)

    class Meta:
        model = Target
        fields = '__all__'
        read_only_fields = ("id", "creates_at", "updated_at")