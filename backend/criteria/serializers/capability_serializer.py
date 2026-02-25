from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from criteria.models.capability_model import Capability
from criteria.models.criterion_model import Criterion


class CriterionShortOutputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Criterion
        fields = ['code', 'name_arabic', 'name_english']


class CapababilityOutputSerializer(serializers.ModelSerializer):
    # Nested serializer to show linked criterion details
    criterion = CriterionShortOutputSerializer()

    class Meta:
        model = Capability
        fields = [
            'code',
            'name_arabic',
            'name_english',
            'criterion',
            'description_arabic',
            'description_english',
            'maturity_level_arabic',
            'maturity_level_english',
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
    name_arabic = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
                message='A capability with this Arabic name already exists.',
            )
        ],
    )
    name_english = serializers.CharField(
        max_length=50,
        validators=[
            UniqueValidator(
                queryset=Capability.objects.all(),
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

    description_arabic = serializers.CharField(allow_blank=True, required=False, default='')
    description_english = serializers.CharField(allow_blank=True, required=False, default='')
    maturity_level_arabic = serializers.CharField(allow_blank=True, required=False, default='low')
    maturity_level_english = serializers.CharField(allow_blank=True, required=False, default='low')
    is_active = serializers.BooleanField(default=True)

    def validate(self, data):
        if 'name_english' in data and isinstance(data['name_english'], str):
            data['name_english'] = data['name_english'].strip().lower()
        if 'name_arabic' in data and isinstance(data['name_arabic'], str):
            data['name_arabic'] = data['name_arabic'].strip()

        return data
