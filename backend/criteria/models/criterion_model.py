import uuid

from django.db import models
from utils.code_generator import Generator


class MaturityLevel(models.TextChoices):
    LOW = 'LOW', 'low'
    MEDIUM = 'MEDIUM', 'medium'
    HIGH = 'HIGH', 'high'


class Criterion(models.Model):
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

    weight = models.FloatField(default=0.0)

    description_ar = models.TextField(blank=True)
    description = models.TextField(blank=True)

    maturity_level = models.CharField(max_length=10)

    status = models.CharField(max_length=20, default='active')

    class Meta:
        verbose_name = 'Criterion'
        verbose_name_plural = 'Criterions'
        db_table = 'criterion'
        constraints = [
            models.CheckConstraint(
                check=models.Q(weight__gte=0.0) & models.Q(weight__lte=1.0),
                name='weight_between_0_and_1',
            )
        ]

    def __str__(self):
        return f'{self.name}-({self.code})'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='CRIT', entity=Criterion)
        self.maturity_level = self.maturity_level.lower()
        self.name = self.name.lower()
        super().save(*args, **kwargs)
