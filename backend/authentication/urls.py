from django.urls import path

from authentication.views.organization_unit_view import OrganizationDetailView, OrganizationUnitCreateListView

urlpatterns = [
    path('organization-unit/', OrganizationUnitCreateListView.as_view(), name='organization-unit-list'),
    path('organization-unit/<str:org_id>', OrganizationDetailView.as_view(), name='organization-unit-detail'),
]
