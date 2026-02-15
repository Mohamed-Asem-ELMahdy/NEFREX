from django.db.models import QuerySet

from kpis.models import Target


def target_list() -> QuerySet[Target]:
    """Get all targets"""
    return Target.objects.select_related('kpi', 'kpi__measurement_unit').all()


def get_target_by_id(target_id: str) -> Target | None:
    """Get target by ID"""
    return Target.objects.select_related('kpi', 'kpi__measurement_unit').filter(id=target_id).first()


def get_targets_by_kpi(kpi_id: str) -> QuerySet[Target]:
    """Get all targets for a specific KPI"""
    return Target.objects.filter(kpi_id=kpi_id).select_related('kpi', 'kpi__measurement_unit')
