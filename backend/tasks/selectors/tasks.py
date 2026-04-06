from tasks.dtos import TaskFilterDTO
from tasks.models import Task


def get_task_by_id(task_id, **kwargs):
    task_filter: TaskFilterDTO = kwargs.get('filter')
    try:
        queryset = Task.objects.all()
        if task_filter and task_filter.include_traces:
            queryset = queryset.prefetch_related('traces')
        return queryset.get(id=task_id)
    except Task.DoesNotExist as err:
        raise Task.DoesNotExist(f'Task with id {task_id} does not exist.') from err


def get_tasks_list(**kwargs):
    queryset = Task.objects.all()

    task_filter: TaskFilterDTO = kwargs.get('filter')

    if filter:
        include_traces = task_filter.include_traces
        query_filter = task_filter.get_fields
        queryset = queryset.filter(**query_filter)
        if include_traces:
            queryset = queryset.prefetch_related('traces')

    return queryset
