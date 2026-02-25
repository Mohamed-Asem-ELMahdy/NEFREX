from django.db.models import QuerySet

from authentication.models.organization_unit_model import OrganizationUnitModel


def organization_unit_list() -> QuerySet[OrganizationUnitModel]:
    return OrganizationUnitModel.objects.prefetch_related('kpis').all()


def get_organization_by_id(organization_unit_id: str) -> OrganizationUnitModel | None:
    organization_unit = OrganizationUnitModel.objects.prefetch_related('kpis').filter(id=organization_unit_id).first()
    return organization_unit
