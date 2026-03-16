from django.db import transaction
from organization.models import OrganizationUnitModel
from users.models.custom_user_model import CustomUser


@transaction.atomic
def add_user_to_org(*, org_unit: OrganizationUnitModel, users: list[CustomUser]):
    org_unit.users.add(*users)
    return org_unit


@transaction.atomic
def remove_user_from_org(*, org_unit: OrganizationUnitModel, users: list[CustomUser]):
    org_unit.users.remove(*users)
    return org_unit
