from core.enums import ObjectStatus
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

    name_ar = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=criterion_list(),
                message='A criterion with this Arabic name already exists.',
            )
        ],
    )
    name = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=criterion_list(),
                message='A criterion with this English name already exists.',
            )
        ],
    )
    weight = serializers.FloatField(required=False, default=0.0)
    description_ar = serializers.CharField(allow_blank=True, required=False, default='')
    description = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level = serializers.CharField(allow_blank=True, required=False, default='low')
    status = serializers.CharField(max_length=10, default=ObjectStatus.ACTIVE)

    def validate_weight(self, value):
        if value < 0.0 or value > 1.0:
            raise serializers.ValidationError('Weight must be between 0.0 and 1.0.')
        return value

    def validate(self, data):
        if 'name' in data and isinstance(data['name'], str):
            data['name'] = data['name'].strip().lower()
        if 'name_ar' in data and isinstance(data['name_ar'], str):
            data['name_ar'] = data['name_ar'].strip()

        return data


class CriterionOutputSerializer(serializers.ModelSerializer):
    capability_count = serializers.SerializerMethodField()

    class Meta:
        model = Criterion
        fields = [
            'code',
            'name_ar',
            'name',
            'weight',
            'description_ar',
            'description',
            'maturity_level',
            'status',
            'capability_count',
        ]

    def get_capability_count(self, obj):
        return count_capabilities_by_criterion(obj.code)
