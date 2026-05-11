from dataclasses import dataclass
from typing import Any

from core.enums import ObjectStatus
from django.db.models import QuerySet
from kpis.models import KPI


def kpi_list() -> QuerySet[KPI]:

    return KPI.objects.select_related('measurement_unit', 'target').prefetch_related('capabilities').all()


def get_kpi_by_id(kpi_id: str) -> KPI | None:

    return (
        KPI.objects.select_related('measurement_unit', 'target')
        .prefetch_related('capabilities')
        .filter(id=kpi_id)
        .first()
    )


def get_kpi_by_code(code: str) -> KPI | None:

    return (
        KPI.objects.select_related('measurement_unit', 'target')
        .prefetch_related('capabilities')
        .filter(code=code)
        .first()
    )


def active_kpis() -> QuerySet[KPI]:

    return (
        KPI.objects.filter(status=ObjectStatus.ACTIVE)
        .select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
    )


def get_kpis_by_measurement_unit(measurement_unit_id: str) -> QuerySet[KPI]:

    return (
        KPI.objects.filter(measurement_unit_id=measurement_unit_id)
        .select_related('measurement_unit', 'target')
        .prefetch_related('capabilities', 'observations')
    )


@dataclass
class KPICalculatedData:
    kpi: KPI
    values: list[dict[str, Any]]


# the default is to return all values of the kpis in all terms.
# you can pass the term_id to get the value of all kpis in this term.
# but i see don't pass the id and if you want to calculate a specific term use the calculate endpoint.
# A7la mesa 3leek ya kabeer.


def get_all_kpis_calculated(*, term_id: str | None = None) -> list[KPICalculatedData]:
    from kpis.calculation_package.calc_service import calculate_kpi

    kpis = kpi_list()
    result = []

    for kpi in kpis:
        values = calculate_kpi(kpi.formula, academic_term_id=term_id)
        result.append(KPICalculatedData(kpi=kpi, values=values))

    return result
