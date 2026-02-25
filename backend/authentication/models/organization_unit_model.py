import uuid

from django.db import models
from kpis.models.kpi_model import KPI


class OrganizationUnitModel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name_english = models.CharField(max_length=255, unique=True, null=False)
    name_arabic = models.CharField(max_length=255, unique=True, null=False)

    kpis = models.ManyToManyField(
        KPI,
        related_name='organization_units',
        blank=True,
    )

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'organization_unit'
        verbose_name = 'Organization Unit'
        verbose_name_plural = 'Organization Units'

        indexes = [
            models.Index(fields=['is_active']),
            models.Index(fields=['name_english']),
        ]

        constraints = [
            models.UniqueConstraint(fields=['name_english'], name='unique_name_english'),
            models.UniqueConstraint(fields=['name_arabic'], name='unique_name_arabic'),
        ]

    def __str__(self):
        return f'{self.name_english} - {self.name_arabic}'
