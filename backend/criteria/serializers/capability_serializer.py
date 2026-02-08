from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.models.capability_model import Capability, MaturityLevel
from criteria.models.criterion_model import Criterion
from criteria.selectors.criterion_selectors import active_criterion


class CriterionShortOutputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Criterion
        fields = ['code', 'name']


class CapababilityOutputSerializer(serializers.ModelSerializer):
    # Nested serializer to show linked criterion details
    criterion = CriterionShortOutputSerializer()

    class Meta:
        model = Capability
        fields = [
            'code',
            'name',
            'criterion',
            'weight',
            'description',
            'maturity_level',
            'is_active',
        ]


class CapabilityInputSerializer(serializers.Serializer):
    code = serializers.CharField(
        max_length=100,
        required=False,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                message='Capability code must be unique.',
            )
        ],
    )
    name = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                message='A capability with this name already exists.',
            )
        ],
    )

    # This enforces that you can only link to an ACTIVE criterion
    criterion_code = serializers.SlugRelatedField(
        queryset=active_criterion(),
        slug_field='code',
        source='criterion',
        required=True,
        error_messages={'does_not_exist': 'The selected criterion is either inactive or does not exist.'},
    )

    weight = serializers.FloatField(default=0.0)
    description = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level = serializers.ChoiceField(choices=MaturityLevel.choices, default=MaturityLevel.LOW)
    is_active = serializers.BooleanField(default=True)

    def validate_weight(self, value):
        if value < 0.0 or value > 1.0:
            raise serializers.ValidationError('Weight must be between 0.0 and 1.0.')
        return value
