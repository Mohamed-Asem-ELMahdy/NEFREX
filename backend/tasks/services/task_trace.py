from tasks.models import TaskTrace


def create_task_trace(task, changes):
    content = get_trace_content(changes)
    # TODO : add updated by currently signed in user
    trace = TaskTrace(task_id=task.id, content=content)
    trace.save()


def get_trace_content(changes):
    content = ''
    for field, values in changes.items():
        content += f'{field} has been changed from {values["old"]} to {values["new"]}\n'

    return content
