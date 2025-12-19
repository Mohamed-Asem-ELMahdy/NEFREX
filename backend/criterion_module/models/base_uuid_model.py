import uuid

from django.db import models

class BaseUUIDModel(models.Model):
    """
    Abstract base model that provides a UUID primary key.
    Use this for all domain models to keep IDs consistent and opaque.
    """
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )
    code = models.CharField(
        max_length=100,
        unique=True,
        null=False,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        abstract = True
