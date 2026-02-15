from django.core.exceptions import ValidationError
from django.db import IntegrityError
from rest_framework.exceptions import ValidationError as DRFValidationError

from kpis.models.academic_term_model import AcademicTerm


def create_academic_term(**validated_data) -> AcademicTerm:
    """Create a new academic term"""
    academic_term = AcademicTerm(**validated_data)
    try:
        academic_term.full_clean()
        academic_term.save()
        return academic_term
    except ValidationError as ve:
        raise DRFValidationError(ve.message_dict) from ve
    except IntegrityError as ie:
        raise DRFValidationError({'detail': 'Database integrity error'}) from ie


def update_academic_term(academic_term: AcademicTerm, **validated_data) -> AcademicTerm:
    """Update an existing academic term"""

    for field, value in validated_data.items():
        setattr(academic_term, field, value)

    try:
        academic_term.full_clean()
        academic_term.save()
        return academic_term
    except ValidationError as ve:  # exception comes from model.
        raise DRFValidationError(ve.message_dict) from ve
    except IntegrityError as ie:
        raise DRFValidationError({'detail': 'Database integrity error'}) from ie


def delete_academic_term(academic_term: AcademicTerm):
    academic_term.delete()
