from core.enums import ObjectStatus
from criteria.models.capability_model import Capability
from django.db.models import QuerySet


def capability_list() -> QuerySet[Capability]:
    return Capability.objects.select_related('criterion').all()


def get_capability_by_id(capability_id: str) -> Capability | None:
    return Capability.objects.select_related('criterion').filter(id=capability_id).first()


def get_capability_by_code(capability_code: str) -> Capability | None:
    return Capability.objects.select_related('criterion').filter(code=capability_code).first()


def active_capability() -> QuerySet[Capability]:
    return Capability.objects.filter(status=ObjectStatus.ACTIVE)


def count_capabilities_by_criterion(criterion_code: str) -> int:
    return Capability.objects.filter(criterion__code=criterion_code).count()
