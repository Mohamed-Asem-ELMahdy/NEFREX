from rest_framework import serializers

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.observation_model import Observation
from kpis.selectors.kpi_selectors import kpi_list
from kpis.selectors.observation_selectors import get_observation_kpis


class ObservationOutputSerializer(serializers.ModelSerializer):
    kpis = serializers.SerializerMethodField()
    academic_term = serializers.SlugRelatedField(slug_field='name', read_only=True)

    class Meta:
        model = Observation
        fields = (
            'id',
            'name',
            'value',
            'description',
            'kpis',
            'academic_term',
        )

    def get_kpis(self, obj):
        return [{'name': kpi.name, 'code': kpi.code} for kpi in get_observation_kpis(obj.id)]


class ObservationInputSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255, required=True)
    value = serializers.FloatField(required=True)
    description = serializers.CharField(max_length=255, required=False, allow_blank=True)
    kpis = serializers.SlugRelatedField(slug_field='code', queryset=kpi_list(), many=True, required=False)
    academic_term = serializers.SlugRelatedField(slug_field='name', queryset=AcademicTerm.objects.all(), required=True)
