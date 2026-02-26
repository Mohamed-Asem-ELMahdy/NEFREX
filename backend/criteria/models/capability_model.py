import uuid

from core.enums import ObjectStatus
from django.db import models
from utils.code_generator import Generator

from criteria.models.criterion_model import Criterion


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

    name_ar = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=50, unique=True)

    criterion = models.ForeignKey(
        Criterion,
        on_delete=models.CASCADE,
        related_name='capability',
    )

    description_ar = models.TextField(blank=True)
    description = models.TextField(blank=True)

    maturity_level = models.CharField(max_length=10)

    status = models.CharField(max_length=10, choices=ObjectStatus, default=ObjectStatus.ACTIVE)

    class Meta:
        verbose_name = 'Capability'
        verbose_name_plural = 'Capabilities'
        db_table = 'capability'

    def __str__(self):
        return f'{self.name}-({self.code})'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='CAP', entity=Capability)
        if self.maturity_level:
            self.maturity_level = self.maturity_level.upper()
        self.name = self.name.lower()
        super().save(*args, **kwargs)
