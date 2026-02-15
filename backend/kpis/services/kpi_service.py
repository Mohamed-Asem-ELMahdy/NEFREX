from django.db import transaction

from kpis.models.kpi_model import KPI
from kpis.models.target_model import Target

default_target = {'target_value': 0.0, 'tolerance_low': 0.0, 'tolerance_high': 0.0}


@transaction.atomic
def create_kpi(**validated_data):

    capability_codes = validated_data.pop('capability_codes', [])
    target = validated_data.pop('target', None)

    kpi = KPI.objects.create(**validated_data)

    if capability_codes:
        kpi.capabilities.set(capability_codes)

    Target.objects.create(kpi=kpi, **(target or default_target))

    kpi.full_clean()
    kpi.save()

    return kpi


@transaction.atomic
def update_kpi(kpi: KPI, **validated_data) -> KPI:
    capability_codes = validated_data.pop('capability_codes', None)
    target_data = validated_data.pop('target', None)

    for field, value in validated_data.items():
        setattr(kpi, field, value)

    if validated_data:
        kpi.save(update_fields=validated_data.keys())

    # Update capabilities
    if capability_codes is not None:
        kpi.capabilities.set(capability_codes)

    if target_data is not None:
        if hasattr(kpi, 'target'):
            for field, value in target_data.items():
                setattr(kpi.target, field, value)
            kpi.target.save(update_fields=target_data.keys())

    return kpi


@transaction.atomic
def delete_kpi(*, kpi: KPI) -> None:
    kpi.delete()
