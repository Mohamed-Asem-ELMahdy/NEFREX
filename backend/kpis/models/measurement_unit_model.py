import uuid

from core.enums import ObjectStatus
from django.db import models


class MeasurementUnit(models.Model):
    class MeasurementType(models.TextChoices):
        PERCENTAGE = 'PERCENTAGE', 'percentage'
        CURRENCY = 'CURRENCY', 'currency'
        NUMBER = 'NUMBER', 'number'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name_ar = models.CharField(max_length=50)
    name = models.CharField(max_length=50)

    type_ar = models.CharField(
        max_length=20,
    )
    type = models.CharField(
        max_length=20,
    )

    status = models.CharField(max_length=10, default=ObjectStatus.ACTIVE, choices=ObjectStatus)

    class Meta:
        db_table = 'measurement_unit'
        verbose_name = 'Measurement Unit'
        verbose_name_plural = 'Measurement Units'

        constraints = [
            models.UniqueConstraint(fields=['name_ar', 'type_ar'], name='unique_measurement_unit_name_type_ar'),
            models.UniqueConstraint(fields=['name', 'type'], name='unique_measurement_unit_name_type'),
        ]

    def __str__(self):
        return f'{self.name_ar}-{self.type_ar}'

    def save(self, *args, **kwargs):
        self.name = self.name.lower()
        self.type = self.type.lower()
        self.full_clean()
        super().save(*args, **kwargs)

    @property
    def full_name(self):
        return f'{self.name}-{self.type}'
