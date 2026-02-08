from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework.exceptions import ValidationError as DRFValidationError

from criteria.models.criterion_model import Criterion
from criteria.selectors.capability_selectors import capability_list
from criteria.service.capability_service import delete_capability


@transaction.atomic
def create_criterion(*, name, weight=0.0, maturity_level, description='', is_active=True, code=None) -> Criterion:
    instance = Criterion(
        name=name,
        code=code,
        weight=weight,
        maturity_level=maturity_level,
        description=description,
        is_active=is_active,
    )
    try:
        instance.full_clean()  # Triggers model-level validation & constraints
        instance.save()
    except DjangoValidationError as e:
        raise DRFValidationError(e.message_dict) from e
    return instance


@transaction.atomic
def update_criterion(*, instance: Criterion, data) -> Criterion:
    for field, value in data.items():
        setattr(instance, field, value)

    try:
        instance.full_clean()
        instance.save()
    except DjangoValidationError as e:
        raise DRFValidationError(e.message_dict) from e
    return instance


@transaction.atomic
def delete_criterion(*, instance: Criterion) -> None:
    update_criterion(instance=instance, data={'is_active': False})
    list = capability_list()
    for capability in list:
        if capability.criterion.code == instance.code:
            delete_capability(instance=capability)
