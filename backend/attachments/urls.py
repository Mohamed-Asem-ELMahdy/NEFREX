from django.urls import path

from attachments.views.evidence import (
    EvidenceDetailView,
    EvidenceListView,
)

urlpatterns = [
    path('evidences/', EvidenceListView.as_view(), name='evidence-list'),
    path('evidences/<uuid:file_id>/', EvidenceDetailView.as_view(), name='evidence-detail'),
]
