from rest_framework.routers import DefaultRouter
from criterion_module.views.measurement_unit_view import MeasurementUnitViewSet
router = DefaultRouter()

router.register('', MeasurementUnitViewSet, basename='measurement-unit')

urlpatterns = router.urls