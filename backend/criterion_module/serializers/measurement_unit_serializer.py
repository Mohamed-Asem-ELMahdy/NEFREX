from rest_framework import serializers

from criterion_module.models.measurement_unit import MeasurementUnit


class MeasurementUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = MeasurementUnit
        fields = '__all__'
        read_only_fields = ("id", "creates_at", "updated_at")
