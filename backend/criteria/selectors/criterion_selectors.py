from django.db.models import QuerySet

from criteria.models import Criterion


def criterion_list() -> QuerySet[Criterion]:
    return Criterion.objects.all().order_by('-is_active', 'name')


def get_criterion_by_id(*, criterion_id: str) -> Criterion | None:
    return Criterion.objects.filter(id=criterion_id).first()


def get_criterion_by_code(*, code: str) -> Criterion | None:
    return Criterion.objects.filter(code=code).first()


def active_criterion() -> QuerySet[Criterion]:
    return Criterion.objects.filter(is_active=True)
