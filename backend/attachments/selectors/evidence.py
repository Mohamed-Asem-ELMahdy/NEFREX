from django.db.models.query import QuerySet

from attachments.models import Evidence


def get_evidence_files(**kwargs) -> QuerySet[Evidence]:
    evidence_filter_dto = kwargs.get('evidence_filter_dto')
    filters = evidence_filter_dto.get_fields if evidence_filter_dto else {}
    if filters.get('display_name'):
        filters['display_name__icontains'] = filters.pop('display_name')
    return Evidence.objects.select_related('observation', 'uploaded_by').filter(**filters).order_by('-uploaded_at')
