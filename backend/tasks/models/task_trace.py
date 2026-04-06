import uuid

from core.settings import AUTH_USER_MODEL
from django.db import models

from .tasks import Task


class TaskTrace(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name='traces')
    content = models.CharField(max_length=255)
    updated_by = models.ForeignKey(AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'task_trace'

    def __str__(self):
        return f'{self.content} by {self.updated_by} at {self.updated_at}'
