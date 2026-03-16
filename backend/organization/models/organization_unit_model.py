import uuid

from django.db import models
from kpis.models.kpi_model import KPI


class OrganizationUnitModel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255, unique=True, null=False)
    name_ar = models.CharField(max_length=255, unique=True, null=False)

    kpis = models.ManyToManyField(
        KPI,
        related_name='organization_units',
        blank=True,
        null=True,
    )

    status = models.CharField(max_length=20, default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'organization_unit'
        verbose_name = 'Organization Unit'
        verbose_name_plural = 'Organization Units'

        indexes = [
            models.Index(fields=['status']),
            models.Index(fields=['name']),
        ]

        constraints = [
            models.UniqueConstraint(fields=['name'], name='unique_name'),
            models.UniqueConstraint(fields=['name_ar'], name='unique_name_ar'),
        ]

    def __str__(self):
        self.name = self.name.lower().strip()
        self.name_ar = self.name_ar.strip()
        return f'{self.name} - {self.name_ar}'
