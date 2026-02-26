from django.db import models


class ObjectStatus(models.TextChoices):
    ACTIVE = 'AC', 'ACTIVE'
    INACTIVE = 'NA', 'INACTIVE'
    PENDING = 'PN', 'PENDING'
