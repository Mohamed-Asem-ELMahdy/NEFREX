from django.db import models

from criterion_module.models.base_uuid_model import BaseUUIDModel


class Criterion(BaseUUIDModel):

    name = models.CharField(max_length=255, unique=True, null=False)
    weight = models.DecimalField(
        max_digits=3, decimal_places=2, null=True, blank=True
    )
    description = models.TextField(null=True, blank=True)
    
    maturity_level = models.CharField(
        max_length=255,
        blank=True,
        null=True,
    )

    class Meta:
        db_table = "criterion"
        verbose_name = "Criterion"
        verbose_name_plural = "Criteria"
        constraints = [
            models.UniqueConstraint(
                fields=["name"],
                name="uniq_criterion_name",
            )
        ]
        indexes = [
            models.Index(fields=["name"]),
        ]

    def __str__(self) -> str:
        return self.name + " " + self.description
