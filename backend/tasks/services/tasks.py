from core.events import domain_action_executed
from django.db import transaction
from tracing.services import get_deleted_object_payload, get_new_object_payload, get_updated_object_payload

from tasks.models import Task
from tasks.selectors.tasks import get_task_by_id

# User is set to none for now


@transaction.atomic
def create_task(data):
    task = Task.objects.create(**data)
    transaction.on_commit(
        lambda: domain_action_executed.send(
            sender=task.__class__, instance=task, user=None, payload=get_new_object_payload(task)
        )
    )
    return task


@transaction.atomic
def update_task(task_id, data):
    task = get_task_by_id(task_id)

    changes = {}
    for field, value in data.items():
        old_value = getattr(task, field)
        if old_value != value:
            changes[field] = {'old': old_value, 'new': value}
            setattr(task, field, value)

    if len(changes):
        transaction.on_commit(
            lambda: domain_action_executed.send(
                sender=task.__class__, instance=task, user=None, payload=get_updated_object_payload(task, changes)
            )
        )
    task.save()
    return task, len(changes) > 0


@transaction.atomic
def delete_task(task_id):
    task = get_task_by_id(task_id)
    transaction.on_commit(
        lambda: domain_action_executed.send(
            sender=task.__class__, instance=task, user=None, payload=get_deleted_object_payload(task)
        )
    )
    task.delete()
