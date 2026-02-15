import uuid

from django.db import models
from django.utils import timezone

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.kpi_model import KPI


class Observation(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    kpis = models.ManyToManyField(
        KPI,
        related_name='observations',
        blank=True,
    )

    academic_term = models.ForeignKey(
        AcademicTerm,
        on_delete=models.CASCADE,
        related_name='observations',
        null=True,
        blank=True,
    )

    name = models.CharField(max_length=50)
    value = models.FloatField()

    description = models.TextField(blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        db_table = 'observations'
        verbose_name = 'Observation'
        verbose_name_plural = 'Observations'
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['academic_term']),
            models.Index(fields=['academic_term', 'name']),
        ]

        constraints = [
            models.UniqueConstraint(fields=['name', 'academic_term'], name='unique_observation_name_per_term'),
            models.CheckConstraint(
                check=models.Q(value__gte=0),
                name='observation_value_non_negative',
            ),
        ]

    def __str__(self):
        return f'{self.name}-{self.value}'
