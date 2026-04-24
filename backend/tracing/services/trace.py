from django.contrib.contenttypes.models import ContentType

from tracing.dependencies import trace_repository
from tracing.models import Trace
from tracing.services.payload_builder import get_instance_id


def create_trace(instance, user, payload):
    content_type = ContentType.objects.get_for_model(instance)
    object_id = get_instance_id(instance)
    if not object_id and isinstance(payload, dict):
        object_id = payload.get('target', {}).get('id')
    user_id = user.id if user else None

    trace = {'object_type': content_type, 'object_id': object_id, 'committed_by_id': user_id, 'content': payload}
    trace_repository.save(trace)
    return [Trace.objects.filter(object_id=object_id, object_type=content_type).last()]
