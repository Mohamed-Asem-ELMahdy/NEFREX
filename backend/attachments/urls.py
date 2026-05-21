from django.urls import path

from attachments.views.evidence import EvidenceDetailView, EvidenceDownloadView, EvidenceListView

urlpatterns = [
    path('evidences/', EvidenceListView.as_view(), name='evidence-list'),
    path('evidences/<uuid:file_id>/', EvidenceDetailView.as_view(), name='evidence-detail'),
    path('evidences/<uuid:file_id>/download/', EvidenceDownloadView.as_view(), name='evidence-download'),
]
