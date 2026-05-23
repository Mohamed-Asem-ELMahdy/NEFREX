from django.db import models
from kpis.models import Observation

from attachments.models.base_attachment import BaseAttachment


class Evidence(BaseAttachment):
    observation = models.ForeignKey(
        Observation,
        on_delete=models.PROTECT,
        related_name='evidence_files',
        null=True,
        blank=True,
    )

    class Meta(BaseAttachment.Meta):
        db_table = 'evidence'
