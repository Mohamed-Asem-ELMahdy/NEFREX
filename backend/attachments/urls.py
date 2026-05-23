from django.urls import path

from attachments.views.evidence import (
    EvidenceDetailView,
    EvidenceDownloadView,
    EvidenceListView,
)
from attachments.views.report import (
    ReportDetailView,
    ReportDownloadView,
    ReportListView,
)

urlpatterns = [
    path('reports/', ReportListView.as_view(), name='report-list'),
    path('reports/<uuid:file_id>/', ReportDetailView.as_view(), name='report-detail'),
    path('reports/<uuid:file_id>/download/', ReportDownloadView.as_view(), name='report-download'),
    path('evidences/', EvidenceListView.as_view(), name='evidence-list'),
    path('evidences/<uuid:file_id>/', EvidenceDetailView.as_view(), name='evidence-detail'),
    path('evidences/<uuid:file_id>/download/', EvidenceDownloadView.as_view(), name='evidence-download'),
]
