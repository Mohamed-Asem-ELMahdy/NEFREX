from django.urls import path

from organization.views.kpi_org_view import AddKPIToOrganizationView, RemoveKPIFromOrganizationView
from organization.views.organization_unit_view import OrganizationDetailView, OrganizationUnitCreateListView
from organization.views.user_org_view import AddUserToOrganizationView, RemoveUserFromOrganizationView

urlpatterns = [
    path('organization-unit/', OrganizationUnitCreateListView.as_view(), name='organization-unit-list'),
    path(
        'organization-unit/<uuid:org_id>/users/add',
        AddUserToOrganizationView.as_view(),
        name='organization-unit-update',
    ),
    path(
        'organization-unit/<uuid:org_id>/users/remove',
        RemoveUserFromOrganizationView.as_view(),
        name='organization-unit-update',
    ),
    path(
        'organization-unit/<uuid:org_id>/kpis/add', AddKPIToOrganizationView.as_view(), name='organization-unit-update'
    ),
    path(
        'organization-unit/<uuid:org_id>/kpis/remove',
        RemoveKPIFromOrganizationView.as_view(),
        name='organization-unit-update',
    ),
    path('organization-unit/<uuid:org_id>', OrganizationDetailView.as_view(), name='organization-unit-detail'),
]
