from django.contrib.auth import get_user_model
from rest_framework import serializers

from tasks.models.tasks import Task

from .task_trace import TaskTraceSerializer

User = get_user_model()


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

    def validate(self, task):
        related_module = task.get('related_module', None)
        object_id = task.get('object_id', None)
        if object_id:
            if not related_module:
                raise serializers.ValidationError(
                    {'related_module': 'This field is required when object_id is provided.'}
                )
            model_class = self.get_model_class(related_module)
            if not model_class.objects.filter(id=object_id).exists():
                raise serializers.ValidationError(f'No model with id {object_id} found.')
        return task


class TaskDetailSerializer(serializers.ModelSerializer):
    traces = TaskTraceSerializer(many=True, read_only=True)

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
