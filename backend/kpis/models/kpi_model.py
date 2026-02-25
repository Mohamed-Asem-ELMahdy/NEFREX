import uuid

from criteria.models.capability_model import Capability
from django.db import models
from utils.code_generator import Generator

from kpis.models.measurement_unit_model import MeasurementUnit


class KPI(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name_arabic = models.CharField(max_length=100, unique=True)
    name_english = models.CharField(max_length=100, unique=True)

    code = models.CharField(null=True, blank=True, max_length=30, unique=True, editable=True)

    capabilities = models.ManyToManyField(
        Capability,
        related_name='kpis',
        blank=True,
    )

    description_arabic = models.TextField(blank=True, default='')
    description_english = models.TextField(blank=True, default='')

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
    fromula_ar = models.TextField(blank=True, default='')

    created_at = models.DateTimeField(auto_now_add=True)
    valid_to = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'kpis'
        verbose_name = 'KPI'
        verbose_name_plural = 'KPIs'
        indexes = [
            models.Index(fields=['code']),
            models.Index(fields=['name_english']),
            models.Index(fields=['is_active']),
        ]
        constraints = [
            models.UniqueConstraint(fields=['name_arabic'], name='unique_kpi_name_arabic'),
            models.UniqueConstraint(fields=['name_english'], name='unique_kpi_name_english'),
            models.UniqueConstraint(fields=['code'], name='unique_kpi_code'),
        ]

    def __str__(self):
        return f'{self.code} - {self.name_english}'

    def save(self, *args, **kwargs):
        self.name_english = self.name_english.strip().lower()
        self.formula = self.formula.strip().lower()
        if not self.code:
            self.code = Generator.generate_code(prefix='KPI', entity=KPI)
        self.full_clean()
        super().save(*args, **kwargs)
