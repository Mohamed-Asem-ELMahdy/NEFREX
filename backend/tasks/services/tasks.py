from tasks.models import Task
from tasks.selectors.tasks import get_task_by_id

from .task_trace import create_task_trace


def create_task(data):
    task = Task.objects.create(**data)
    return task


def update_task(task_id, data):
    task = get_task_by_id(task_id)

    changes = {}
    for field, value in data.items():
        old_value = getattr(task, field)
        if old_value != value:
            changes[field] = {'old': old_value, 'new': value}
            setattr(task, field, value)

    if changes:
        create_task_trace(task, changes)
        task.save()
    return task, len(changes) > 0


def delete_task(task_id):
    task = get_task_by_id(task_id)
    task.delete()
