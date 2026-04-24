from tasks.dtos import TaskFilterDTO
from tasks.models import Task


def get_task_by_id(task_id, **kwargs):
    task_filter: TaskFilterDTO = kwargs.get('filter')
    try:
        queryset = Task.objects.filter(id=task_id)
        if task_filter and task_filter.include_traces:
            from tracing.selectors.trace import prefetch_traces_for_objects

            queryset = prefetch_traces_for_objects(queryset, object_type_name='task')
            if not queryset:
                raise Task.DoesNotExist(f'Task with id {task_id} does not exist.')
            return queryset[0]
        return queryset.get()
    except Task.DoesNotExist as err:
        raise Task.DoesNotExist(f'Task with id {task_id} does not exist.') from err


def get_tasks_list(**kwargs):
    queryset = Task.objects.all()

    task_filter: TaskFilterDTO = kwargs.get('filter')

    if task_filter:
        query_filter = task_filter.get_fields
        queryset = queryset.filter(**query_filter)

    return queryset
