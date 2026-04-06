from rest_framework import serializers


class TaskQueryFilterSerializer(serializers.Serializer):
    status = serializers.CharField(required=False)
    priority = serializers.CharField(required=False)
    include_traces = serializers.BooleanField(default=False)
