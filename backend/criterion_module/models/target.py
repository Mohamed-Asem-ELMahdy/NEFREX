from django.db import models

from criterion_module.models.base_uuid_model import BaseUUIDModel
from criterion_module.models.kpi import KPI


class Target(BaseUUIDModel):

    target_value = models.DecimalField(
        max_digits=18,
        decimal_places=4,
    )

    class Meta:
        db_table = "target"
        verbose_name = "Target"
        verbose_name_plural = "Targets"

    def __str__(self) -> str:
        return f"Target for {self.kpi}"
