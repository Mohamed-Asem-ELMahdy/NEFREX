from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from rest_framework.exceptions import ValidationError as DRFValidationError
from users.models.custom_user_model import CustomUser


@transaction.atomic
def register_user(*, email, username, password, **validated_data) -> CustomUser:

    try:
        user = CustomUser.objects.create_user(email=email, username=username, password=password, **validated_data)
    except ValidationError as e:
        raise DRFValidationError(e.message_dict) from e
    except IntegrityError as ie:
        raise DRFValidationError({'detail': 'Database integrity error'}) from ie

    return user
