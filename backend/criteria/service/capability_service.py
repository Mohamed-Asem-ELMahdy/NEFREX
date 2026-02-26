from core.enums import ObjectStatus
from criteria.models.capability_model import Capability, MaturityLevel
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework.exceptions import ValidationError as DRFValidationError


@transaction.atomic
def create_capability(
    *,
    name_ar,
    name,
    criterion,
    description_ar='',
    description='',
    maturity_level=MaturityLevel.LOW,
    status=ObjectStatus.ACTIVE,
    code=None,
) -> Capability:
    instance = Capability(
        code=code,
        name_ar=name_ar,
        name=name,
        criterion=criterion,
        description_ar=description_ar,
        description=description,
        maturity_level=maturity_level,
        status=status,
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
    instance.status = ObjectStatus.ACTIVE
    instance.save()


@transaction.atomic
def hard_delete_capability(*, instance: Capability) -> None:
    instance.delete()
