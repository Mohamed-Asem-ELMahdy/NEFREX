from rest_framework import serializers


class EvidenceQueryFilterSerializer(serializers.Serializer):
    observation_id = serializers.UUIDField(required=False)
    status = serializers.CharField(required=False)
    display_name = serializers.CharField(required=False)
