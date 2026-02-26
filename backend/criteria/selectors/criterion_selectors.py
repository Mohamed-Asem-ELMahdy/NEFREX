from core.enums import ObjectStatus
from criteria.models import Criterion
from django.db.models import Count, QuerySet


def criterion_list() -> QuerySet[Criterion]:
    return Criterion.objects.annotate(capability_count=Count('capability')).order_by('-status', 'name')


def get_criterion_by_id(*, criterion_id: str) -> Criterion | None:
    return Criterion.objects.filter(id=criterion_id).first()


def get_criterion_by_code(*, code: str) -> Criterion | None:
    return Criterion.objects.filter(code=code).first()


def active_criterion() -> QuerySet[Criterion]:
    return Criterion.objects.filter(status=ObjectStatus.ACTIVE)
