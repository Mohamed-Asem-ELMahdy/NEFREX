from django.db import models
from criterion_module.models.base_uuid_model import BaseUUIDModel
from criterion_module.models.criterion import Criterion

class Capability(BaseUUIDModel):

    name = models.CharField(max_length=255, unique=True, null=False)
    description = models.TextField(blank=True)
    maturity_level = models.CharField(
        max_length=255,
        blank=True,
        null=True,
    )

    criterion = models.ForeignKey(
        Criterion,
        on_delete=models.SET_NULL,
        related_name="capabilities",
        null=True,
    )


    class Meta:
        db_table = "capability"
        verbose_name = "Capability"
        verbose_name_plural = "Capabilities"
        constraints = [
            models.UniqueConstraint(
                fields=["name"],
                name="uniq_capability_name",
            )
        ]
        indexes = [
            models.Index(fields=["name"]),
        ]

    def __str__(self) -> str:
        return self.name + " " + self.description
