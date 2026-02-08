from django.urls import path

from criteria.views.capability_views import CapabilityDetailAPI, CapabilityListCreateAPI
from criteria.views.criterion_views import CriterionDetailAPI, CriterionListCreateAPI

urlpatterns = [
    # Criterion URLs
    path('criterion/', CriterionListCreateAPI.as_view(), name='criterion'),
    path(
        'criterion/<str:criterion_code>/',
        CriterionDetailAPI.as_view(),
        name='criterion-detail',
    ),
    # Capability URLs
    path('capability/', CapabilityListCreateAPI.as_view(), name='capabilities'),
    path(
        'capability/<str:code>/',
        CapabilityDetailAPI.as_view(),
        name='capability-detail',
    ),
]
