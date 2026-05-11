from django.urls import include, path
from rest_framework.routers import DefaultRouter

from kpis.views.academic_term_view import AcademicTermDetailAPI, AcademicTermListCreateAPI
from kpis.views.calculation_view import CalculateKPIValueAPIView as KPICalculationView
from kpis.views.kpi_views import (
    KPICalculatedListAPIView,
    KPICapabilityAddAPIView,
    KPICapabilityRemoveAPIView,
    KPIDetailAPIView,
    KPIListCreateAPIView,
)
from kpis.views.measurement_unit_view import MeasurementUnitViewSet
from kpis.views.observation_view import (
    ObservationCreateListView,
    ObservationDetailView,
)

router = DefaultRouter()
router.register(r'measurement-units', MeasurementUnitViewSet)

urlpatterns = [
    # Academic Terms
    path('academic-terms/', AcademicTermListCreateAPI.as_view(), name='academic-term-list'),
    path('academic-terms/<uuid:id>/', AcademicTermDetailAPI.as_view(), name='academic-term-detail'),
    # KPIs
    path('kpis/', KPIListCreateAPIView.as_view(), name='kpi-list'),
    path('kpis/calculated/', KPICalculatedListAPIView.as_view(), name='kpi-calculated-list'),
    # Sub-resource capability routes must come before <str:code>/ to avoid URL conflicts
    path('kpis/<str:code>/capabilities/add/', KPICapabilityAddAPIView.as_view(), name='kpi-capabilities-add'),
    path('kpis/<str:code>/capabilities/remove/', KPICapabilityRemoveAPIView.as_view(), name='kpi-capabilities-remove'),
    path('kpis/<str:code>/', KPIDetailAPIView.as_view(), name='kpi-detail'),
    # Observations
    path('observations/', ObservationCreateListView.as_view(), name='observation-list'),
    path('observations/<uuid:observation_id>/', ObservationDetailView.as_view(), name='observation-detail'),
    # KPI Calculation
    path('kpis/calculate/<str:kpi_code>/', KPICalculationView.as_view(), name='kpi-calculate'),
    # Router URLs (measurement-units)
    path('', include(router.urls)),
]
