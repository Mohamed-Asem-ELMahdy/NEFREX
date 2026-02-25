import uuid

from django.core.exceptions import ValidationError
from django.db import models


class AcademicTerm(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    name_arabic = models.TextField(null=False, blank=False, unique=True)
    name_english = models.TextField(null=False, blank=False, unique=True)

    start_date = models.DateField(null=False, blank=False)
    end_date = models.DateField(null=False, blank=False)

    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'academic_terms'
        verbose_name = 'Academic Term'
        verbose_name_plural = 'Academic Terms'
        constraints = [
            models.UniqueConstraint(fields=['name_arabic'], name='unique_academic_term_name_arabic'),
            models.UniqueConstraint(fields=['name_english'], name='unique_academic_term_name_english'),
            models.UniqueConstraint(fields=['start_date', 'end_date'], name='unique_academic_term_dates'),
            models.CheckConstraint(
                check=models.Q(end_date__gte=models.F('start_date')), name='end_date_after_start_date'
            ),
        ]
        indexes = [
            models.Index(fields=['name_arabic'], name='idx_academic_term_name_arabic'),
            models.Index(fields=['name_english'], name='idx_academic_term_name_english'),
            models.Index(fields=['start_date', 'end_date'], name='date_range_index'),
        ]

    def __str__(self):
        return self.name_arabic

    def save(self, *args, **kwargs):
        self.name_english = self.name_english.lower()
        self.full_clean()
        super().save(*args, **kwargs)

    def clean(self):
        errors = {}
        if self.start_date > self.end_date:
            errors['start_date'] = 'Start date must be before end date.'

        if errors:
            raise ValidationError(errors)
