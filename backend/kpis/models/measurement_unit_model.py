import uuid

from django.db import models


class MeasurementUnit(models.Model):
    class MeasurementType(models.TextChoices):
        PERCENTAGE = 'PERCENTAGE', 'Percentage'
        CURRENCY = 'CURRENCY', 'Currency'
        NUMBER = 'NUMBER', 'Number'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=50)
    type = models.CharField(
        max_length=20,
        choices=MeasurementType.choices,
    )

    class Meta:
        db_table = 'measurement_unit'
        verbose_name = 'Measurement Unit'
        verbose_name_plural = 'Measurement Units'

        constraints = [models.UniqueConstraint(fields=['name', 'type'], name='unique_measurement_unit_name_type')]

    def __str__(self):
        return f'{self.name}-{self.type}'

    def save(self, *args, **kwargs):
        self.name = self.name.upper()
        self.full_clean()
        super().save(*args, **kwargs)

    @property
    def full_name(self):
        return f'{self.name}-{self.type}'
