from attachments.models import Evidence

from .attachment_service import AttachmentService

evidence_service = AttachmentService(Evidence)

__all__ = [
    'AttachmentService',
    'evidence_service',
]
