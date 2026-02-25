from criteria.selectors.capability_selectors import active_capability
from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from kpis.models.kpi_model import KPI
from kpis.models.measurement_unit_model import MeasurementUnit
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
        default=None,
    )

    target = TargetOutputSerializer()

    class Meta:
        model = KPI
        fields = [
            'id',
            'code',
            'name_arabic',
            'name_english',
            'capability_codes',
            'target',
            'description_arabic',
            'description_english',
            'frequency',
            'preferred_trend',
            'formula',
            'formula_ar',
            'measurement_unit_full_name',
            'is_active',
            'created_at',
        ]


class KPIInputSerializer(serializers.Serializer):
    name_arabic = serializers.CharField(required=True, allow_blank=False, max_length=100)
    name_english = serializers.CharField(required=True, allow_blank=False, max_length=100)
    code = serializers.CharField(
        validators=[UniqueValidator(queryset=KPI.objects.all(), message='KPI code must be unique.')],
        required=False,
        allow_blank=True,
        max_length=20,
    )

    description_arabic = serializers.CharField(required=False, allow_blank=True, default='')
    description_english = serializers.CharField(required=False, allow_blank=True, default='')
    frequency = serializers.CharField(required=False, allow_blank=True)
    preferred_trend = serializers.BooleanField(default=True)

    formula = serializers.CharField(required=False, allow_blank=True)
    formula_ar = serializers.CharField(required=False, allow_blank=True)

    measurement_unit_id = serializers.SlugRelatedField(
        queryset=MeasurementUnit.objects.all(),
        slug_field='id',
        source='measurement_unit',
        required=False,
        allow_null=True,
        error_messages={'details': 'The selected measurement unit does not exist.'},
    )

    capability_codes = serializers.SlugRelatedField(
        slug_field='code', queryset=active_capability(), many=True, required=False
    )

    target = TargetInputSerializer(required=False)

    is_active = serializers.BooleanField(default=True)

    def validate_name_arabic(self, value):
        return value.strip()

    def validate_name_english(self, value):
        return value.strip().lower()

    def validate_formula(self, value):
        return value.strip().lower() if value else value

    def validate(self, data):
        instance = self.instance

        name_arabic = data.get('name_arabic', getattr(instance, 'name_arabic', None))
        name_english = data.get('name_english', getattr(instance, 'name_english', None))

        if name_arabic:
            qs = KPI.objects.filter(name_arabic=name_arabic)
            if instance:
                qs = qs.exclude(pk=instance.pk)
            if qs.exists():
                raise serializers.ValidationError({'name_arabic': 'KPI Arabic name must be unique.'})

        if name_english:
            qs = KPI.objects.filter(name_english=name_english)
            if instance:
                qs = qs.exclude(pk=instance.pk)
            if qs.exists():
                raise serializers.ValidationError({'name_english': 'KPI English name must be unique.'})

        return data


class KPICapabilityUpdateSerializer(serializers.Serializer):
    capability_codes = serializers.SlugRelatedField(
        slug_field='code',
        queryset=active_capability(),
        many=True,
        required=True,
    )
