from rest_framework import serializers

from kpis.models import MeasurementUnit


class MeasurementUnitSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = MeasurementUnit
        fields = ('id', 'name_arabic', 'name_english', 'type_arabic', 'type_english', 'full_name', 'is_active')
        read_only_fields = ('id',)
        extra_kwargs = {
            'name_arabic': {'max_length': 50, 'allow_blank': False, 'required': True},
            'name_english': {'max_length': 50, 'allow_blank': False, 'required': True},
            'type_arabic': {'max_length': 20, 'allow_blank': False, 'required': True},
            'type_english': {'max_length': 20, 'allow_blank': False, 'required': True},
        }

    def validate_name_arabic(self, value):
        return value.strip()

    def validate_type_arabic(self, value):
        return value.strip()

    def validate_name_english(self, value):
        return value.strip().lower()

    def validate_type_english(self, value):
        return value.strip().lower()

    def validate(self, data):
        instance = self.instance

        name_arabic = data.get('name_arabic', getattr(instance, 'name_arabic', None))
        type_arabic = data.get('type_arabic', getattr(instance, 'type_arabic', None))
        name_english = data.get('name_english', getattr(instance, 'name_english', None))
        type_english = data.get('type_english', getattr(instance, 'type_english', None))

        arabic_qs = MeasurementUnit.objects.filter(
            name_arabic=name_arabic,
            type_arabic=type_arabic,
        )
        if instance:
            arabic_qs = arabic_qs.exclude(pk=instance.pk)
        if arabic_qs.exists():
            raise serializers.ValidationError(
                {
                    'name_arabic': 'A measurement unit with this Arabic name and type already exists.',
                }
            )

        english_qs = MeasurementUnit.objects.filter(
            name_english=name_english,
            type_english=type_english,
        )
        if instance:
            english_qs = english_qs.exclude(pk=instance.pk)
        if english_qs.exists():
            raise serializers.ValidationError(
                {
                    'name_english': 'A measurement unit with this English name and type already exists.',
                }
            )

        return data

    def get_full_name(self, obj):
        return f'{obj.name_english}-{obj.type_english}'
