from rest_framework import serializers


class ReportQueryFilterSerializer(serializers.Serializer):
    status = serializers.CharField(required=False)
    display_name = serializers.CharField(required=False)
