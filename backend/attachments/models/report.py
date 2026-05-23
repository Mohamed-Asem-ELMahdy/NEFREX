from django.db.models import DateField

from .base_attachment import BaseAttachment


class Report(BaseAttachment):
    report_date = DateField(null=True, blank=True)

    class Meta(BaseAttachment.Meta):
        db_table = 'report'
