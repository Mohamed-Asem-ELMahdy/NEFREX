from core.enums import ObjectStatus
from criteria.models.capability_model import Capability
from criteria.models.criterion_model import Criterion
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError, transaction
from rest_framework.exceptions import ValidationError as DRFValidationError


@transaction.atomic
def create_criterion(
    *,
    name_ar,
    name,
    weight=0.0,
    maturity_level,
    description_ar='',
    description='',
    status=ObjectStatus.ACTIVE,
    code=None,
) -> Criterion:
    name = name.lower()
    instance = Criterion(
        name_ar=name_ar,
        name=name,
        code=code,
        weight=weight,
        maturity_level=maturity_level,
        description_ar=description_ar,
        description=description,
        status=status,
    )
    try:
        instance.full_clean()  # Triggers model-level validation & constraints
        instance.save()
    except DjangoValidationError as e:
        raise DRFValidationError(e.message_dict) from e
    except IntegrityError as e:
        raise DRFValidationError(
            {'detail': 'Database constraint violation (arabic and english should be unique).'}
        ) from e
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
    except IntegrityError as e:
        raise DRFValidationError() from e
    return instance


@transaction.atomic
def delete_criterion(*, instance: Criterion) -> None:
    instance.status = ObjectStatus.ACTIVE
    instance.save()
    Capability.objects.filter(criterion=instance).update(status=ObjectStatus.ACTIVE)


@transaction.atomic
def hard_delete_criterion(*, instance: Criterion) -> None:
    Capability.objects.filter(criterion=instance).delete()
    instance.delete()
