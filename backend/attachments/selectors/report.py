from django.db.models.query import QuerySet

from attachments.models import Report


def get_report_files(**kwargs) -> QuerySet[Report]:
    report_filter_dto = kwargs.get('report_filter_dto')
    filters = report_filter_dto.get_fields if report_filter_dto else {}
    if filters.get('display_name'):
        filters['display_name__icontains'] = filters.pop('display_name')
    return Report.objects.select_related('uploaded_by').filter(**filters).order_by('-uploaded_at')
