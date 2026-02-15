from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.selectors.capability_selectors import active_capability
from kpis.models.kpi_model import KPI
from kpis.models.target_model import Target


class TargetOutputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Target
        fields = ('target_value', 'tolerance_low', 'tolerance_high')


class TargetInputSerializer(serializers.Serializer):
    target_value = serializers.FloatField(required=False)
    tolerance_low = serializers.FloatField(required=False)
    tolerance_high = serializers.FloatField(required=False)


class KPIOutputSerializer(serializers.ModelSerializer):
    capability_codes = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field='code',
        source='capabilities',
    )

    measurement_unit_full_name = serializers.CharField(
        source='measurement_unit.full_name',
        read_only=True,
    )

    target = TargetOutputSerializer()

    class Meta:
        model = KPI
        fields = [
            'id',
            'code',
            'name',
            'capability_codes',
            'target',
            'description',
            'frequency',
            'preferred_trend',
            'formula',
            'measurement_unit_full_name',
            'is_active',
            'created_at',
        ]


class KPIInputSerializer(serializers.Serializer):
    name = serializers.CharField(
        validators=[UniqueValidator(queryset=KPI.objects.all(), message='KPI name must be unique.')],
        required=True,
        allow_blank=False,
    )
    code = serializers.CharField(
        validators=[UniqueValidator(queryset=KPI.objects.all(), message='KPI code must be unique.')],
        required=False,
        allow_blank=True,
    )

    description = serializers.CharField(required=False, allow_blank=True)
    frequency = serializers.ChoiceField(choices=KPI.Frequency.choices, default=KPI.Frequency.ANNUALLY)
    preferred_trend = serializers.BooleanField(default=True)

    formula = serializers.CharField(required=False, allow_blank=True)
    measurement_unit_id = serializers.UUIDField(required=False)

    capability_codes = serializers.SlugRelatedField(
        slug_field='code', queryset=active_capability(), many=True, required=False
    )

    target = TargetInputSerializer(required=False)

    is_active = serializers.BooleanField(default=True)
