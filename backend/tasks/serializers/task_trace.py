from rest_framework import serializers

from tasks.models import TaskTrace


class TaskTraceSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskTrace
        fields = '__all__'
