from django.contrib.contenttypes.models import ContentType

from tracing.models import Trace

from .base import BaseTraceRepository


class DBTraceRepository(BaseTraceRepository):
    def get_content_type(self, object_type):
        if isinstance(object_type, ContentType):
            return object_type
        return ContentType.objects.get(model=str(object_type).lower())

    def save(self, trace: dict):
        model_type = trace.get('object_type')
        trace['object_type'] = self.get_content_type(model_type)
        Trace.objects.create(**trace)

    def get_all_for_object(self, **kwargs):
        object_id = kwargs.get('object_id')
        content_type = self.get_content_type(kwargs.get('object_type'))
        return Trace.objects.filter(object_id=object_id, object_type=content_type).order_by('-committed_at')

    def get_all_for_objects(self, **kwargs):
        object_ids = kwargs.get('object_ids')
        content_type = self.get_content_type(kwargs.get('object_type'))
        return Trace.objects.filter(object_id__in=object_ids, object_type=content_type).order_by('-committed_at')
