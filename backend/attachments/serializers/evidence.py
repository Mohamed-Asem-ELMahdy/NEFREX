from kpis.models import Observation
from kpis.serializers.observation_serializer import ObservationOutputSerializer
from rest_framework import serializers

from attachments.models import Evidence
from attachments.serializers.base_attachment import (
    BaseAttachmentDetailSerializer,
    BaseAttachmentUpdateSerializer,
    BaseAttachmentUploadSerializer,
)


class EvidenceUploadSerializer(BaseAttachmentUploadSerializer):
    observation_id = serializers.PrimaryKeyRelatedField(
        queryset=Observation.objects.all(), source='observation', required=False, write_only=True, allow_null=True
    )

    class Meta(BaseAttachmentUploadSerializer.Meta):
        model = Evidence
        fields = BaseAttachmentUploadSerializer.Meta.fields + ['observation_id']


class EvidenceUpdateSerializer(BaseAttachmentUpdateSerializer):
    observation_id = serializers.PrimaryKeyRelatedField(
        queryset=Observation.objects.all(), source='observation', required=False, write_only=True, allow_null=True
    )

    class Meta(BaseAttachmentUpdateSerializer.Meta):
        model = Evidence
        fields = BaseAttachmentUpdateSerializer.Meta.fields + ['observation_id']


class EvidenceDetailSerializer(BaseAttachmentDetailSerializer):
    observation = ObservationOutputSerializer(read_only=True)
    download_view_name = 'evidence-download'

    class Meta(BaseAttachmentDetailSerializer.Meta):
        model = Evidence
