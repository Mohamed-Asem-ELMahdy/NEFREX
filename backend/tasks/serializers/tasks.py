from criteria.models import Capability, Criterion
from django.contrib.auth import get_user_model
from kpis.models import KPI, AcademicTerm, MeasurementUnit, Observation
from rest_framework import serializers
from tracing.serializers import TraceSerializer

from tasks.models.tasks import ModulesChoices, Task

User = get_user_model()

MODULE_MODEL_MAP = {
    ModulesChoices.CRITERIA: Criterion,
    ModulesChoices.CAPABILITY: Capability,
    ModulesChoices.KPI: KPI,
    ModulesChoices.OBSERVATION: Observation,
    ModulesChoices.ACADEMIC_TERM: AcademicTerm,
    ModulesChoices.MEASUREMENT: MeasurementUnit,
}


class TaskCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'
        extra_kwargs = {
            'assigned_to': {'required': True, 'allow_null': False},
            'assigned_by': {'required': True, 'allow_null': False},
        }

    def validate_assigned_to(self, assigned_to):
        if not assigned_to:
            raise serializers.ValidationError('Task must be assigned to a user.')
        if not User.objects.filter(id=assigned_to.pk).exists():
            raise serializers.ValidationError(f'No user with id {assigned_to.pk} found.')
        return assigned_to

    def validate_assigned_by(self, assigned_by):
        if not assigned_by:
            raise serializers.ValidationError('Task must be assigned by a user.')
        if not User.objects.filter(id=assigned_by.pk).exists():
            raise serializers.ValidationError(f'No user with id {assigned_by.pk} found.')
        return assigned_by

    def validate(self, attrs):
        related_module = attrs.get('related_module', None)
        object_id = attrs.get('object_id', None)
        if object_id:
            if not related_module:
                raise serializers.ValidationError(
                    {'related_module': 'This field is required when object_id is provided.'}
                )
            model_class = MODULE_MODEL_MAP.get(related_module)
            if not model_class:
                raise serializers.ValidationError({'related_module': f'Unknown module: {related_module}'})
            if not model_class.objects.filter(id=object_id).exists():
                raise serializers.ValidationError({'object_id': f'No object with id {object_id} found.'})
        return attrs


class TaskDetailSerializer(serializers.ModelSerializer):
    traces = TraceSerializer(many=True, read_only=True)

    class Meta:
        model = Task
        fields = '__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        include_traces = self.context.get('include_traces', False)
        if not include_traces:
            self.fields.pop('traces', None)

    def validate_id(self, value):
        if not Task.objects.filter(id=value).exists():
            raise serializers.ValidationError(f'No task with id {value} found.')
        return value
