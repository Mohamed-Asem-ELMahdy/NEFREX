import uuid

from django.db import models


class MeasurementUnit(models.Model):
    """
    Master data for KPI measurement units (e.g. %, count).
    In the future you can:
      - localize the name
      - add conversion rules between units
    """
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )
    name = models.CharField(max_length=255)
    # e.g. "ratio", "absolute", "time", ... – left free-text for flexibility
    type = models.CharField(max_length=100)

    class Meta:
        db_table = "measurement_unit"
        verbose_name = "Measurement Unit"
        verbose_name_plural = "Measurement Units"

    def __str__(self) -> str:
        return self.name
