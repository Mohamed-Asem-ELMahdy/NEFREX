from core.enums import ObjectStatus
from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.models.capability_model import Capability
from criteria.models.criterion_model import Criterion


class CriterionShortOutputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Criterion
        fields = ['code', 'name_ar', 'name']


class CapababilityOutputSerializer(serializers.ModelSerializer):
    # Nested serializer to show linked criterion details
    criterion = CriterionShortOutputSerializer()

    class Meta:
        model = Capability
        fields = [
            'code',
            'name_ar',
            'name',
            'criterion',
            'description_ar',
            'description',
            'maturity_level',
            'status',
        ]


class CapabilityInputSerializer(serializers.Serializer):
    code = serializers.CharField(
        max_length=100,
        required=False,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                lookup='iexact',
                message='Capability code must be unique.',
            )
        ],
    )
    name_ar = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                lookup='iexact',
                message='A capability with this Arabic name already exists.',
            )
        ],
    )
    name = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                lookup='iexact',
                message='A capability with this English name already exists.',
            )
        ],
    )

    # This enforces that you can only link to an ACTIVE criterion
    criterion_code = serializers.SlugRelatedField(
        queryset=Criterion.objects.all(),
        slug_field='code',
        source='criterion',
        required=True,
        error_messages={'does_not_exist': 'The selected criterion is either inactive or does not exist.'},
    )

    description_ar = serializers.CharField(allow_blank=True, required=False, default='')
    description = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level = serializers.CharField(allow_blank=True, required=False, default='low')
    status = serializers.CharField(max_length=10, default=ObjectStatus.ACTIVE)

    def validate(self, attrs):
        if 'name' in attrs and isinstance(attrs['name'], str):
            attrs['name'] = attrs['name'].strip().lower()
        if 'name_ar' in attrs and isinstance(attrs['name_ar'], str):
            attrs['name_ar'] = attrs['name_ar'].strip()

        return attrs
