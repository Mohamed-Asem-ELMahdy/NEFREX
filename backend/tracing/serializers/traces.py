from rest_framework import serializers

from tracing.models import Trace


class TraceSerializer(serializers.ModelSerializer):
    object_type = serializers.CharField(source='object_type.model', read_only=True)

    class Meta:
        model = Trace
        fields = '__all__'
