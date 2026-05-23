from attachments.models import Report
from attachments.serializers.base_attachment import (
    BaseAttachmentDetailSerializer,
    BaseAttachmentUpdateSerializer,
    BaseAttachmentUploadSerializer,
)


class ReportUploadSerializer(BaseAttachmentUploadSerializer):
    class Meta(BaseAttachmentUploadSerializer.Meta):
        model = Report
        fields = BaseAttachmentUploadSerializer.Meta.fields + ['report_date']


class ReportUpdateSerializer(BaseAttachmentUpdateSerializer):
    class Meta(BaseAttachmentUpdateSerializer.Meta):
        model = Report
        fields = BaseAttachmentUpdateSerializer.Meta.fields + ['report_date']


class ReportDetailSerializer(BaseAttachmentDetailSerializer):
    download_view_name = 'report-download'

    class Meta(BaseAttachmentDetailSerializer.Meta):
        model = Report
