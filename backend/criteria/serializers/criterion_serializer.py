from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.models.criterion_model import Criterion, MaturityLevel
from criteria.selectors.capability_selectors import count_capabilities_by_criterion
from criteria.selectors.criterion_selectors import criterion_list


class CriterionInputSerializer(serializers.Serializer):
    code = serializers.CharField(
        max_length=100,
        required=False,
        validators=[UniqueValidator(queryset=criterion_list(), message='Criterion code must be unique.')],
    )

    name = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=criterion_list(),
                message='A criterion with this name already exists.',
            )
        ],
    )
    weight = serializers.FloatField(required=False, default=0.0)
    description = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level = serializers.ChoiceField(choices=MaturityLevel.choices, default=MaturityLevel.LOW)
    is_active = serializers.BooleanField(default=True)

    def validate_weight(self, value):
        if value < 0.0 or value > 1.0:
            raise serializers.ValidationError('Weight must be between 0.0 and 1.0.')
        return value


class CriterionOutputSerializer(serializers.ModelSerializer):
    capability_count = serializers.SerializerMethodField()

    class Meta:
        model = Criterion
        fields = [
            'code',
            'name',
            'weight',
            'description',
            'maturity_level',
            'is_active',
            'capability_count',
        ]

    def get_capability_count(self, obj):
        return count_capabilities_by_criterion(obj.code)
