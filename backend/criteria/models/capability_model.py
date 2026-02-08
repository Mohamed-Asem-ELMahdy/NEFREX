import uuid

from django.db import models

from criteria.models.criterion_model import Criterion
from criteria.utils.code_generator import Generator


class MaturityLevel(models.TextChoices):
    LOW = 'LOW', 'Low'
    MEDIUM = 'MEDIUM', 'Medium'
    HIGH = 'HIGH', 'High'


class Capability(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        blank=False,
    )
    code = models.CharField(
        max_length=100,
        null=False,
        blank=True,
        unique=True,
    )

    name = models.CharField(max_length=50, unique=True)

    criterion = models.ForeignKey(
        Criterion,
        on_delete=models.CASCADE,
        related_name='capability',
    )

    weight = models.FloatField(default=0.0)

    description = models.TextField(blank=True)

    maturity_level = models.CharField(max_length=10, choices=MaturityLevel.choices, default=MaturityLevel.LOW)

    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Capability'
        verbose_name_plural = 'Capabilities'

        db_table = 'capability'
        constraints = [
            models.CheckConstraint(
                check=models.Q(weight__gte=0.0) & models.Q(weight__lte=1.0),
                name='capability_weight_between_0_and_1',
            )
        ]

    def __str__(self):
        return f'{self.name}-({self.code})'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='CAP', entity=Capability)
        super().save(*args, **kwargs)
