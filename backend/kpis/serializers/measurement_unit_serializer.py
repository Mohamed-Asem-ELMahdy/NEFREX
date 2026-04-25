from rest_framework import serializers

from kpis.models import MeasurementUnit


class MeasurementUnitSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = MeasurementUnit
        fields = ('id', 'name_ar', 'name', 'type_ar', 'type', 'full_name', 'status')
        read_only_fields = ('id',)
        extra_kwargs = {
            'name_ar': {'max_length': 50, 'allow_blank': False, 'required': True},
            'name': {'max_length': 50, 'allow_blank': False, 'required': True},
            'type_ar': {'max_length': 20, 'allow_blank': False, 'required': True},
            'type': {'max_length': 20, 'allow_blank': False, 'required': True},
        }

    def validate_name_ar(self, value):
        return value.strip()

    def validate_type_ar(self, value):
        return value.strip()

    def validate_name(self, value):
        return value.strip().lower()

    def validate_type(self, value):
        return value.strip().lower()

    def validate(self, attrs):
        instance = self.instance

        name_ar = attrs.get('name_ar', getattr(instance, 'name_ar', None))
        type_ar = attrs.get('type_ar', getattr(instance, 'type_ar', None))
        name = attrs.get('name', getattr(instance, 'name', None))
        type = attrs.get('type', getattr(instance, 'type', None))

        arabic_qs = MeasurementUnit.objects.filter(
            name_ar=name_ar,
            type_ar=type_ar,
        )
        if instance:
            arabic_qs = arabic_qs.exclude(pk=instance.pk)
        if arabic_qs.exists():
            raise serializers.ValidationError(
                {
                    'name_ar': 'A measurement unit with this Arabic name and type already exists.',
                }
            )

        english_qs = MeasurementUnit.objects.filter(
            name=name,
            type=type,
        )
        if instance:
            english_qs = english_qs.exclude(pk=instance.pk)
        if english_qs.exists():
            raise serializers.ValidationError(
                {
                    'name': 'A measurement unit with this English name and type already exists.',
                }
            )

        return attrs

    def get_full_name(self, obj):
        return f'{obj.name}-{obj.type}'
