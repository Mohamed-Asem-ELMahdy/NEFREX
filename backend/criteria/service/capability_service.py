from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework.exceptions import ValidationError as DRFValidationError

from criteria.models.capability_model import Capability, MaturityLevel


@transaction.atomic
def create_capability(
    *,
    name,
    criterion,
    weight=0.0,
    description='',
    maturity_level=MaturityLevel.LOW,
    is_active=True,
    code=None,
) -> Capability:
    instance = Capability(
        code=code,
        name=name,
        criterion=criterion,
        weight=weight,
        description=description,
        maturity_level=maturity_level,
        is_active=is_active,
    )

    try:
        instance.full_clean()
        instance.save()
    except DjangoValidationError as e:
        raise DRFValidationError(e.message_dict) from e

    return instance


@transaction.atomic
def update_capability(*, instance: Capability, data) -> Capability:
    for field, value in data.items():
        setattr(instance, field, value)

    try:
        instance.full_clean()
        instance.save()
    except DjangoValidationError as e:
        raise DRFValidationError(e.message_dict) from e

    return instance


@transaction.atomic
def delete_capability(*, instance: Capability) -> None:
    # Soft delete approach
    instance.is_active = False
    instance.save()
