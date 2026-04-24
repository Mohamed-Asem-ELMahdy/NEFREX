import uuid

from core.enums import PriorityStatus, TaskStatus
from core.settings import AUTH_USER_MODEL
from django.db import models
from django.utils import timezone


class ModulesChoices(models.TextChoices):
    CRITERIA = 'criteria', 'Criteria'
    CAPABILITY = 'capability', 'Capability'
    KPI = 'kpi', 'KPI'
    OBSERVATION = 'observation', 'Observation'
    ACADEMIC_TERM = 'academic_term', 'Academic Term'
    MEASUREMENT = 'measurement_unit', 'Measurement Unit'


class Task(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    description = models.TextField(blank=True)
    description_ar = models.TextField(blank=True)
    related_module = models.CharField(max_length=100, blank=True, choices=ModulesChoices)
    object_id = models.UUIDField(blank=True, null=True)
    assigned_at = models.DateTimeField(auto_now_add=True)
    deadline = models.DateTimeField(blank=True, null=True)
    assigned_to = models.ForeignKey(
        AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='tasks'
    )
    assigned_by = models.ForeignKey(
        AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_tasks'
    )
    priority = models.CharField(max_length=5, choices=PriorityStatus, default=PriorityStatus.MEDIUM)
    status = models.CharField(max_length=5, choices=TaskStatus, default=TaskStatus.NEW)

    class Meta:
        db_table = 'task'

    def __str__(self):
        return f'Task: assigned to {str(self.assigned_to)} by {str(self.assigned_by)}'

    def save(self, *args, **kwargs):
        ref_time = self.assigned_at or timezone.now()
        if self.deadline and self.deadline < ref_time:
            raise ValueError('Deadline cannot be earlier than assigned_at')
        super().save(*args, **kwargs)

    # We are using this property to be able to access traces using dot notation
    # task.traces.all()
    @property
    def traces(self):
        if hasattr(self, '_prefetched_traces'):
            return self._prefetched_traces
        from tracing.selectors.trace import get_all_for_object

        return get_all_for_object(object_type=self.__class__.__name__, object_id=self.id)
