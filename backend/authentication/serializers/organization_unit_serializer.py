from kpis.models.kpi_model import KPI
from kpis.selectors.kpi_selectors import kpi_list
from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from authentication.models.organization_unit_model import OrganizationUnitModel


class OrganizationUnitInputSerializer(serializers.Serializer):
    name_arabic = serializers.CharField(
        max_length=255,
        required=True,
        validators=[
            UniqueValidator(
                queryset=OrganizationUnitModel.objects.all(), message='Organization unit Arabic name already exists'
            )
        ],
    )

    name_english = serializers.CharField(
        max_length=255,
        required=True,
        validators=[
            UniqueValidator(
                queryset=OrganizationUnitModel.objects.all(), message='Organization unit English name already exists'
            )
        ],
    )

    kpis = serializers.SlugRelatedField(many=True, queryset=kpi_list(), required=False, slug_field='code')


class KPIShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = KPI
        fields = ['code', 'name_arabic', 'name_english']


class OrganizationUnitOutputSerializer(serializers.ModelSerializer):
    kpis = KPIShortSerializer(many=True, read_only=True)

    class Meta:
        model = OrganizationUnitModel
        fields = (
            'id',
            'name_arabic',
            'name_english',
            'kpis',
            'created_at',
            'updated_at',
        )


class OrganizationUnitUpdateSerializer(serializers.Serializer):
    name_arabic = serializers.CharField(
        max_length=255,
        required=False,
        validators=[
            UniqueValidator(
                queryset=OrganizationUnitModel.objects.all(), message='Organization unit Arabic name already exists'
            )
        ],
    )

    name_english = serializers.CharField(
        max_length=255,
        required=False,
        validators=[
            UniqueValidator(
                queryset=OrganizationUnitModel.objects.all(), message='Organization unit English name already exists'
            )
        ],
    )

    kpis = serializers.SlugRelatedField(many=True, queryset=kpi_list(), required=False, slug_field='code')
