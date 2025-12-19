from django.db import models

from criterion_module.models.base_uuid_model import BaseUUIDModel
from criterion_module.models.capability import Capability
from criterion_module.models.measurement_unit import MeasurementUnit

preferred_trends =[(-1, 'Decrease'), (0, 'No Change'), (1, 'Increase')]

class KPI(BaseUUIDModel):
    name = models.CharField(max_length=255)
    code = models.CharField(max_length=100, unique=True,)
    descreption_arabic = models.TextField(
        null=True,
    )
    descreption_english = models.TextField(
        null=True,
    )

    frequency = models.CharField(max_length=100, null=True,)

    preferred_trend = models.IntegerField(choices=preferred_trends)  

    collection_method = models.TextField(null=True)

    measurement_unit = models.ForeignKey(
        MeasurementUnit,
        on_delete=models.CASCADE,
        related_name="kpis",
        null=True,
    )


    capability = models.ForeignKey(
        Capability,
        on_delete=models.CASCADE,
        related_name="kpis",
        null=True,
    )

    formula = models.TextField(
        null=False,
    )

    validations = models.TextField(
        null=True,
    )

    

    # required permission not done till now

    valid_to = models.DateField(
        null=True,
    )

    actual_value = models.DecimalField(
        max_digits=18,
        decimal_places=4,
        null=True,
    )

    attributes = models.JSONField(
        null=True,
    )

    target_value = models.ForeignKey(
        'Target',
        on_delete=models.CASCADE,
        related_name="kpi_target",
        blank=True,
        null=True,
    )

    def save (self, *args, **kwargs):
        # Custom save logic can be added here
        from criterion_module.services.calculate_kpi_actual_value import calculate_kpi_actual_value
        if self.formula and self.attributes:
                result = calculate_kpi_actual_value(self.formula, self.attributes)
                self.actual_value = result
        super().save(*args, **kwargs)

    class Meta:
        db_table = "kpi"
        verbose_name = "KPI"
        verbose_name_plural = "KPIs"
