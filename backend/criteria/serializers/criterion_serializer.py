from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.models.criterion_model import Criterion
from criteria.selectors.capability_selectors import count_capabilities_by_criterion
from criteria.selectors.criterion_selectors import criterion_list


class CriterionInputSerializer(serializers.Serializer):
    code = serializers.CharField(
        max_length=100,
        required=False,
        validators=[UniqueValidator(queryset=criterion_list(), message='Criterion code must be unique.')],
    )

    name_arabic = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=criterion_list(),
                message='A criterion with this Arabic name already exists.',
            )
        ],
    )
    name_english = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=criterion_list(),
                message='A criterion with this English name already exists.',
            )
        ],
    )
    weight = serializers.FloatField(required=False, default=0.0)
    description_arabic = serializers.CharField(allow_blank=True, required=False, default='')
    description_english = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level_arabic = serializers.CharField(allow_blank=True, required=False, default='منخفض')
    maturity_level_english = serializers.CharField(allow_blank=True, required=False, default='low')
    is_active = serializers.BooleanField(default=True)

    def validate_weight(self, value):
        if value < 0.0 or value > 1.0:
            raise serializers.ValidationError('Weight must be between 0.0 and 1.0.')
        return value

    def validate(self, data):
        if 'name_english' in data and isinstance(data['name_english'], str):
            data['name_english'] = data['name_english'].strip().lower()
        if 'name_arabic' in data and isinstance(data['name_arabic'], str):
            data['name_arabic'] = data['name_arabic'].strip()

        return data


class CriterionOutputSerializer(serializers.ModelSerializer):
    capability_count = serializers.SerializerMethodField()

    class Meta:
        model = Criterion
        fields = [
            'code',
            'name_arabic',
            'name_english',
            'weight',
            'description_arabic',
            'description_english',
            'maturity_level_arabic',
            'maturity_level_english',
            'is_active',
            'capability_count',
        ]

    def get_capability_count(self, obj):
        return count_capabilities_by_criterion(obj.code)
