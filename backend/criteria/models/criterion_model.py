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

    name_arabic = models.CharField(max_length=50, unique=True)
    name_english = models.CharField(max_length=50, unique=True)

    weight = models.FloatField(default=0.0)

    description_arabic = models.TextField(blank=True)
    description_english = models.TextField(blank=True)

    maturity_level_arabic = models.CharField(max_length=10)
    maturity_level_english = models.CharField(max_length=10)

    is_active = models.BooleanField(default=True)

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
        return f'{self.name_english}-({self.code})'

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = Generator.generate_code(prefix='CRIT', entity=Criterion)
        self.maturity_level_english = self.maturity_level_english.lower()
        self.name_english = self.name_english.lower()
        super().save(*args, **kwargs)
