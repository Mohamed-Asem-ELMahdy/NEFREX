from django.db.models import QuerySet

from criteria.models.capability_model import Capability


def capability_list() -> QuerySet[Capability]:
    return Capability.objects.select_related('criterion').all()


def get_capability_by_id(capability_id: str) -> Capability | None:
    return Capability.objects.filter(id=capability_id).first()


def get_capability_by_code(capability_code: str) -> Capability | None:
    return Capability.objects.filter(code=capability_code).first()


def active_capability() -> QuerySet[Capability]:
    return Capability.objects.filter(is_active=True)


def count_capabilities_by_criterion(criterion_code: str) -> int:
    return Capability.objects.filter(criterion__code=criterion_code).count()
