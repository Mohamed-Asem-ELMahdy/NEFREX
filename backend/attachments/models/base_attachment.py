import os
import uuid

from core.enums import AttachmentFileType, ObjectStatus
from core.settings import AUTH_USER_MODEL
from django.db import models


def attachment_upload_path(instance, filename):
    _, ext = os.path.splitext(filename)
    folder = instance.__class__.__name__.lower() + 's'
    return f'{folder}/{uuid.uuid4()}{ext}'


class BaseAttachment(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    file = models.FileField(upload_to=attachment_upload_path)
    file_type = models.CharField(default=AttachmentFileType.OTHER, choices=AttachmentFileType)
    display_name = models.TextField(blank=True, default='')
    file_size = models.BigIntegerField(null=True, blank=True)
    file_hash = models.TextField(blank=True, default='')
    description = models.TextField(blank=True, default='')
    description_ar = models.TextField(blank=True, default='')
    uploaded_by = models.ForeignKey(
        AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='%(class)s_uploaded',
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=10, default=ObjectStatus.ACTIVE, choices=ObjectStatus)

    class Meta:
        abstract = True
        ordering = ['-uploaded_at']

    def __str__(self):
        return f'{self.__class__.__name__}: {self.display_name or self.id}'
