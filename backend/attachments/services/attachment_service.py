import hashlib
import logging

from core.events import domain_action_executed
from django.core.files.uploadedfile import UploadedFile
from django.db import models, transaction
from tracing.services import (
    get_deleted_object_payload,
    get_new_object_payload,
    get_updated_object_payload,
)

logger = logging.getLogger(__name__)


class AttachmentService:
    def __init__(self, model_class):
        self.model_class = model_class

    @transaction.atomic
    def upload(self, user, file: UploadedFile, metadata: dict):

        display_name = metadata.pop('display_name', None) or file.name
        file.seek(0)

        sha256 = hashlib.sha256()
        for chunk in file.chunks():
            sha256.update(chunk)
        file_hash = sha256.hexdigest()

        file.seek(0)
        metadata['file_hash'] = file_hash
        metadata['file_size'] = file.size

        instance = self.model_class.objects.create(file=file, display_name=display_name, uploaded_by=user, **metadata)

        transaction.on_commit(
            lambda: domain_action_executed.send(
                sender=self.model_class,
                instance=instance,
                user=user,
                payload=get_new_object_payload(instance),
            )
        )

        logger.debug(f'{self.model_class.__name__} {instance.id} created successfully')
        return instance

    @transaction.atomic
    def update(self, user, instance_id: str, data: dict):

        instance = self.model_class.objects.get(id=instance_id)

        changes = {}
        for field, value in data.items():
            old_value = getattr(instance, field)
            if old_value != value:
                safe_old = (
                    getattr(old_value, 'id', str(old_value)) if isinstance(old_value, models.Model) else old_value
                )
                safe_new = getattr(value, 'id', str(value)) if isinstance(value, models.Model) else value

                changes[field] = {'old': safe_old, 'new': safe_new}
                setattr(instance, field, value)

        if changes:
            instance.save(update_fields=changes.keys())
            transaction.on_commit(
                lambda: domain_action_executed.send(
                    sender=self.model_class,
                    instance=instance,
                    user=user,
                    payload=get_updated_object_payload(instance, changes),
                )
            )

        logger.debug(f'{self.model_class.__name__} {instance_id} updated successfully')
        return instance

    @transaction.atomic
    def delete(self, user, instance_id: str):

        instance = self.model_class.objects.get(id=instance_id)
        payload = get_deleted_object_payload(instance)

        transaction.on_commit(
            lambda: domain_action_executed.send(
                sender=self.model_class,
                instance=instance,
                user=user,
                payload=payload,
            )
        )

        instance.delete()
        logger.debug(f'{self.model_class.__name__} {instance_id} deleted successfully')
