import uuid

from django.db import models

from criteria.models.capability_model import Capability
from kpis.models.measurement_unit_model import MeasurementUnit
from utils.code_generator import Generator


class KPI(models.Model):
    class Frequency(models.TextChoices):
        ANNUALLY = 'ANNUALLY', 'Annually'
        MONTHLY = 'MONTHLY', 'Monthly'
        WEEKLY = 'WEEKLY', 'Weekly'
        SEMESTERLY = 'SEMESTERLY', 'Semesterly'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name = models.CharField(max_length=100, unique=True)

    code = models.CharField(null=True, blank=True, max_length=30, unique=True, editable=True)

    capabilities = models.ManyToManyField(
        Capability,
        related_name='kpis',
        blank=True,
    )

    description = models.TextField(blank=True)

    preferred_trend = models.BooleanField(default=True)

    frequency = models.CharField(
        max_length=10,
        choices=Frequency.choices,
        default=Frequency.ANNUALLY,
    )

    measurement_unit = models.ForeignKey(
        MeasurementUnit,
        on_delete=models.SET_NULL,
        related_name='kpis',
        null=True,
        blank=True,
    )

    formula = models.TextField(blank=True, default='')

    created_at = models.DateTimeField(auto_now_add=True)
    valid_to = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'kpis'
        verbose_name = 'KPI'
        verbose_name_plural = 'KPIs'
        indexes = [
            models.Index(fields=['code']),
            models.Index(fields=['name']),
            models.Index(fields=['is_active']),
        ]
        constraints = [
            models.UniqueConstraint(fields=['name', 'code'], name='unique_kpi_name_per_unit'),
            models.UniqueConstraint(fields=['name'], name='unique_kpi_name'),
            models.UniqueConstraint(fields=['code'], name='unique_kpi_code'),
        ]

    def __str__(self):
        return f'{self.code} - {self.name}'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='KPI', entity=KPI)
        super().save(*args, **kwargs)
