import uuid

from core.enums import ObjectStatus
from criteria.models.capability_model import Capability
from django.db import models
from utils.code_generator import Generator

from kpis.models.measurement_unit_model import MeasurementUnit


class KPI(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name_ar = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=100, unique=True)

    code = models.CharField(null=True, blank=True, max_length=30, unique=True, editable=True)

    capabilities = models.ManyToManyField(
        Capability,
        related_name='kpis',
        blank=True,
    )

    description_ar = models.TextField(blank=True, default='')
    description = models.TextField(blank=True, default='')

    preferred_trend = models.BooleanField(default=True)

    frequency = models.CharField(
        max_length=10,
        blank=True,
        default='',
    )

    measurement_unit = models.ForeignKey(
        MeasurementUnit,
        on_delete=models.SET_NULL,
        related_name='kpis',
        null=True,
        blank=True,
    )

    formula = models.TextField(blank=True, default='')  # you can compute the formula even it is written in arabic.
    formula_ar = models.TextField(blank=True, default='')

    created_at = models.DateTimeField(auto_now_add=True)
    valid_to = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=10, default=ObjectStatus.ACTIVE, choices=ObjectStatus)

    class Meta:
        db_table = 'kpis'
        verbose_name = 'KPI'
        verbose_name_plural = 'KPIs'
        indexes = [
            models.Index(fields=['code']),
            models.Index(fields=['name']),
            models.Index(fields=['status']),
        ]
        constraints = [
            models.UniqueConstraint(fields=['name_ar'], name='unique_kpi_name_ar'),
            models.UniqueConstraint(fields=['name'], name='unique_kpi_name'),
            models.UniqueConstraint(fields=['code'], name='unique_kpi_code'),
        ]

    def __str__(self):
        return f'{self.code} - {self.name}'

    def save(self, *args, **kwargs):
        self.name = self.name.strip().lower()
        self.formula = self.formula.strip().lower()
        if not self.code:
            self.code = Generator.generate_code(prefix='KPI', entity=KPI)
        self.full_clean()
        super().save(*args, **kwargs)
