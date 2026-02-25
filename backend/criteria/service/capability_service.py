from criteria.models.capability_model import Capability, MaturityLevel
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework.exceptions import ValidationError as DRFValidationError


@transaction.atomic
def create_capability(
    *,
    name_arabic,
    name_english,
    criterion,
    description_arabic='',
    description_english='',
    maturity_level_arabic=MaturityLevel.LOW,
    maturity_level_english=MaturityLevel.LOW,
    is_active=True,
    code=None,
) -> Capability:
    instance = Capability(
        code=code,
        name_arabic=name_arabic,
        name_english=name_english,
        criterion=criterion,
        description_arabic=description_arabic,
        description_english=description_english,
        maturity_level_arabic=maturity_level_arabic,
        maturity_level_english=maturity_level_english,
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


@transaction.atomic
def hard_delete_capability(*, instance: Capability) -> None:
    instance.delete()
