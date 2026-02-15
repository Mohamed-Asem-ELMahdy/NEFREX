from django.db.models import QuerySet

from kpis.models import KPI


def kpi_list() -> QuerySet[KPI]:

    return (
        KPI.objects.select_related('measurement_unit', 'target').prefetch_related('capabilities', 'observations').all()
    )


def get_kpi_by_id(kpi_id: str) -> KPI | None:

    return (
        KPI.objects.select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
        .filter(id=kpi_id)
        .first()
    )


def get_kpi_by_code(code: str) -> KPI | None:

    return (
        KPI.objects.select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
        .filter(code=code)
        .first()
    )


def active_kpis() -> QuerySet[KPI]:

    return (
        KPI.objects.filter(is_active=True)
        .select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
    )


def get_kpis_by_measurement_unit(measurement_unit_id: str) -> QuerySet[KPI]:

    return (
        KPI.objects.filter(measurement_unit_id=measurement_unit_id)
        .select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
    )
