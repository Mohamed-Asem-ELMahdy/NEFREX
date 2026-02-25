from criteria.models.capability_model import Capability
from django.db import transaction
from kpis.models.kpi_model import KPI
from kpis.models.target_model import Target

default_target = {'target_value': 0.0, 'tolerance_low': 0.0, 'tolerance_high': 0.0}


@transaction.atomic
def create_kpi(**validated_data):

    capability_codes = validated_data.pop('capability_codes', [])
    target = validated_data.pop('target', None)

    kpi = KPI(**validated_data)

    kpi.full_clean()
    kpi.save()

    if capability_codes:
        kpi.capabilities.set(capability_codes)

    Target.objects.create(kpi=kpi, **(target or default_target))

    return kpi


@transaction.atomic
def update_kpi(kpi: KPI, **validated_data) -> KPI:
    capability_codes = validated_data.pop('capability_codes', None)
    target_data = validated_data.pop('target', None)

    for field, value in validated_data.items():
        setattr(kpi, field, value)

    if validated_data:
        kpi.save(update_fields=validated_data.keys())

    # Update capabilities — no-op guard skips DB writes when nothing changed
    if capability_codes is not None:
        existing = set(kpi.capabilities.values_list('code', flat=True))
        incoming = {c.code for c in capability_codes}
        if existing != incoming:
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


@transaction.atomic
def add_capabilities_to_kpi(*, kpi: KPI, capabilities: list[Capability]) -> KPI:
    kpi.capabilities.add(*capabilities)
    return kpi


@transaction.atomic
def remove_capabilities_from_kpi(*, kpi: KPI, capabilities: list[Capability]) -> KPI:
    kpi.capabilities.remove(*capabilities)
    return kpi
