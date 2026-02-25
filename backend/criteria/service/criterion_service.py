from criteria.models.capability_model import Capability
from criteria.models.criterion_model import Criterion
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError, transaction
from rest_framework.exceptions import ValidationError as DRFValidationError


@transaction.atomic
def create_criterion(
    *,
    name_arabic,
    name_english,
    weight=0.0,
    maturity_level_arabic,
    maturity_level_english,
    description_arabic='',
    description_english='',
    is_active=True,
    code=None,
) -> Criterion:
    name_english = name_english.lower()
    instance = Criterion(
        name_arabic=name_arabic,
        name_english=name_english,
        code=code,
        weight=weight,
        maturity_level_arabic=maturity_level_arabic,
        maturity_level_english=maturity_level_english,
        description_arabic=description_arabic,
        description_english=description_english,
        is_active=is_active,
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
    instance.is_active = False
    instance.save()
    Capability.objects.filter(criterion=instance).update(is_active=False)


@transaction.atomic
def hard_delete_criterion(*, instance: Criterion) -> None:
    Capability.objects.filter(criterion=instance).delete()
    instance.delete()
