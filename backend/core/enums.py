from django.db import models


class ObjectStatus(models.TextChoices):
    ACTIVE = 'AC', 'ACTIVE'
    INACTIVE = 'NA', 'INACTIVE'
    PENDING = 'PN', 'PENDING'


class TaskStatus(models.TextChoices):
    ACTIVE = 'AC', 'ACTIVE'
    INACTIVE = 'NA', 'INACTIVE'
    COMPLETED = 'CP', 'COMPLETED'
    PENDING = 'PN', 'PENDING'
    IN_PROGRESS = 'IP', 'IN_PROGRESS'
    CLOSED = 'CL', 'CLOSED'
    NEW = 'N', 'NEW'


class PriorityStatus(models.TextChoices):
    LOW = 'L', 'Low'
    MEDIUM = 'M', 'Medium'
    HIGH = 'H', 'High'


class AttachmentFileType(models.TextChoices):
    PDF = 'PDF'
    IMAGE = 'Image'
    VIDEO = 'Video'
    WORD = 'Word'
    EXCEL = 'Excel'
    OTHER = 'Other'


EvidenceObjectType = AttachmentFileType
