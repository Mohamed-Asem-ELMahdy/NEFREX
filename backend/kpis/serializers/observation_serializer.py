from rest_framework import serializers

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.kpi_model import KPI
from kpis.models.observation_model import Observation


class ObservationOutputSerializer(serializers.ModelSerializer):
    kpis = serializers.SerializerMethodField()
    academic_term = serializers.SlugRelatedField(read_only=True, slug_field='name_english')

    class Meta:
        model = Observation
        fields = (
            'id',
            'variable',
            'value',
            'description_arabic',
            'description_english',
            'kpis',
            'academic_term',
            'created_at',
            'is_active',
        )

    def get_kpis(self, obj):
        return [kpi.code for kpi in obj.kpis.all()]


class ObservationInputSerializer(serializers.Serializer):
    variable = serializers.CharField(max_length=50, required=True, allow_blank=False)

    value = serializers.FloatField(required=True, min_value=0)

    description_arabic = serializers.CharField(required=False, allow_blank=True, default='')
    description_english = serializers.CharField(required=False, allow_blank=True, default='')

    academic_term = serializers.PrimaryKeyRelatedField(
        queryset=AcademicTerm.objects.all(),
        required=True,
    )
    is_active = serializers.BooleanField(required=False, default=True)

    def validate_variable(self, value: str) -> str:
        return value.strip().lower()

    def validate_academic_term(self, term: AcademicTerm) -> AcademicTerm:
        if not term.is_active:
            raise serializers.ValidationError(
                f"Academic term '{term.name_english}' is not active and cannot accept new observations."
            )
        return term

    def validate(self, data: dict) -> dict:

        variable = data.get('variable')
        academic_term = data.get('academic_term')
        instance = self.context.get('instance')

        # Rule – unique (variable, academic_term)
        if variable and academic_term:
            qs = Observation.objects.filter(
                variable=variable,
                academic_term=academic_term,
                is_active=True,
            )
            if instance:
                qs = qs.exclude(pk=instance.pk)
            if qs.exists():
                raise serializers.ValidationError(
                    {
                        'variable': (
                            f"An observation with the variable '{variable}' "
                            f"already exists for the academic term '{academic_term.name_english}'."
                        )
                    }
                )

        return data


class ObservationKPIUpdateSerializer(serializers.Serializer):
    kpi_codes = serializers.SlugRelatedField(
        slug_field='code',
        queryset=KPI.objects.all(),
        many=True,
        required=True,
    )
