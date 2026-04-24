import uuid

from core.settings import AUTH_USER_MODEL
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
from django.db import models


class Trace(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    content = models.JSONField(default=dict)
    committed_by = models.ForeignKey(AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    committed_at = models.DateTimeField(auto_now_add=True)

    object_type = models.ForeignKey(ContentType, on_delete=models.SET_NULL, null=True, blank=True)
    object_id = models.CharField(max_length=255)
    content_object = GenericForeignKey('object_type', 'object_id')

    class Meta:
        db_table = 'trace'

    def __str__(self):
        return f'{self.content} by {self.committed_by} at {self.committed_at}'
