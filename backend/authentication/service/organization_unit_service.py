from authentication.models import OrganizationUnitModel
from django.db import transaction


@transaction.atomic
def create_organization_unit(**validated_data):
    kpis = validated_data.pop('kpis', [])

    organization_unit = OrganizationUnitModel(**validated_data)
    organization_unit.full_clean()
    organization_unit.save()

    if kpis:
        organization_unit.kpis.set(kpis)

    return organization_unit


@transaction.atomic
def update_organization_unit(organization_unit, **validated_data):

    kpis = validated_data.pop('kpis', None)

    for field, value in validated_data.items():
        setattr(organization_unit, field, value)

    if kpis is not None:
        organization_unit.kpis.set(kpis)

    organization_unit.full_clean()
    organization_unit.save()

    return organization_unit


@transaction.atomic
def delete_organization_unit(organization_unit):
    organization_unit.delete()
