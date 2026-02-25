import uuid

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

    name_arabic = models.CharField(max_length=50, unique=True)
    name_english = models.CharField(max_length=50, unique=True)

    criterion = models.ForeignKey(
        Criterion,
        on_delete=models.CASCADE,
        related_name='capability',
    )

    description_arabic = models.TextField(blank=True)
    description_english = models.TextField(blank=True)

    maturity_level_arabic = models.CharField(max_length=10)
    maturity_level_english = models.CharField(max_length=10)

    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Capability'
        verbose_name_plural = 'Capabilities'
        db_table = 'capability'

    def __str__(self):
        return f'{self.name_english}-({self.code})'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='CAP', entity=Capability)
        if self.maturity_level_arabic:
            self.maturity_level_arabic = self.maturity_level_arabic.upper()
        if self.maturity_level_english:
            self.maturity_level_english = self.maturity_level_english.upper()
        self.name_english = self.name_english.lower()
        super().save(*args, **kwargs)
