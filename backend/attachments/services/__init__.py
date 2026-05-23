from attachments.models import Evidence, Report

from .attachment_service import AttachmentService

evidence_service = AttachmentService(Evidence)
report_service = AttachmentService(Report)

__all__ = [
    'AttachmentService',
    'evidence_service',
    'report_service',
]
