from core.enums import ObjectStatus
from django.db.models import QuerySet
from kpis.models import AcademicTerm


def academic_term_list() -> QuerySet[AcademicTerm]:
    """Get all academic terms"""
    return AcademicTerm.objects.all()


def active_academic_terms() -> QuerySet[AcademicTerm]:
    """Get all active academic terms"""
    return AcademicTerm.objects.filter(status=ObjectStatus.ACTIVE)


def get_academic_term_by_name(name: str) -> AcademicTerm | None:
    """Get academic term by name"""
    name = name.lower()
    return AcademicTerm.objects.filter(name=name).first()


def get_academic_term_by_date(start: str, end: str) -> AcademicTerm | None:
    """Get academic term by start and end date"""
    return AcademicTerm.objects.filter(start_date=start, end_date=end).first()


def get_academic_term_by_id(id: str) -> AcademicTerm | None:
    return AcademicTerm.objects.filter(id=id).first()
