from rest_framework import serializers

from kpis.models import MeasurementUnit


class MeasurementUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = MeasurementUnit
        fields = ('id', 'name', 'type', 'full_name')
