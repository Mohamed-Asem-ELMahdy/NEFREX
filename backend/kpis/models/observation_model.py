import uuid

from django.core.validators import MinValueValidator
from django.db import models
from django.utils import timezone

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.kpi_model import KPI


class Observation(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    # Many-to-many KPIs, optional
    kpis = models.ManyToManyField(
        KPI,
        related_name='observation',
        blank=True,
        db_table='observation_kpis',
    )

    academic_term = models.ForeignKey(
        AcademicTerm,
        on_delete=models.CASCADE,
        related_name='observations',
        null=True,
        blank=True,
    )

    variable = models.CharField(max_length=50, null=False, blank=False)

    value = models.FloatField(validators=[MinValueValidator(0)], null=False, blank=False)

    description_arabic = models.TextField(blank=True, default='')
    description_english = models.TextField(blank=True, default='')

    created_at = models.DateTimeField(default=timezone.now)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'observation'
        verbose_name = 'Observation'
        verbose_name_plural = 'Observations'

        indexes = [
            models.Index(fields=['academic_term', 'variable']),
        ]

        constraints = [
            models.UniqueConstraint(
                fields=['variable', 'academic_term'], name='unique_observation_name_per_term_english'
            ),
        ]

    def __str__(self):
        return f'{self.variable}-{self.value}'

    def save(self, *args, **kwargs):
        if self.variable:
            self.variable = self.variable.lower()
        super().save(*args, **kwargs)
