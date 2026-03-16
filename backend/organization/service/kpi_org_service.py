from django.db import transaction
from kpis.models import KPI
from organization.models import OrganizationUnitModel


@transaction.atomic
def add_kpi_to_org(*, org_unit: OrganizationUnitModel, kpis: list[KPI]):
    org_unit.kpis.add(*kpis)


@transaction.atomic
def remove_kpi_from_org(*, org_unit: OrganizationUnitModel, kpis: list[KPI]):
    org_unit.kpis.remove(*kpis)
