import uuid

from django.db import models


class MeasurementUnit(models.Model):
    class MeasurementType(models.TextChoices):
        PERCENTAGE = 'PERCENTAGE', 'percentage'
        CURRENCY = 'CURRENCY', 'currency'
        NUMBER = 'NUMBER', 'number'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name_arabic = models.CharField(max_length=50)
    name_english = models.CharField(max_length=50)

    type_arabic = models.CharField(
        max_length=20,
    )
    type_english = models.CharField(
        max_length=20,
    )

    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'measurement_unit'
        verbose_name = 'Measurement Unit'
        verbose_name_plural = 'Measurement Units'

        constraints = [
            models.UniqueConstraint(
                fields=['name_arabic', 'type_arabic'], name='unique_measurement_unit_name_type_arabic'
            ),
            models.UniqueConstraint(
                fields=['name_english', 'type_english'], name='unique_measurement_unit_name_type_english'
            ),
        ]

    def __str__(self):
        return f'{self.name_arabic}-{self.type_arabic}'

    def save(self, *args, **kwargs):
        self.name_english = self.name_english.lower()
        self.type_english = self.type_english.lower()
        self.full_clean()
        super().save(*args, **kwargs)

    @property
    def full_name(self):
        return f'{self.name_english}-{self.type_english}'
