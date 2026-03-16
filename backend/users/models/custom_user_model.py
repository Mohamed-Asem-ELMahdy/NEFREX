import uuid

from core.enums import ObjectStatus as Status
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from organization.models.organization_unit_model import OrganizationUnitModel

from users.models.custom_manager import CustomManager


class CustomUser(AbstractBaseUser, PermissionsMixin):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    username = models.CharField(max_length=255, unique=True, null=False)
    email = models.EmailField(max_length=255, unique=True, null=False)

    org_unit = models.ForeignKey(
        OrganizationUnitModel,
        on_delete=models.CASCADE,
        related_name='users',
        null=True,
        blank=True,
    )

    is_staff = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    status = models.CharField(
        max_length=10,
        choices=Status,
        default=Status.ACTIVE,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    objects = CustomManager()

    class Meta:
        db_table = 'user'
        verbose_name = 'user'
        verbose_name_plural = 'users'

    def __str__(self):
        return self.username
