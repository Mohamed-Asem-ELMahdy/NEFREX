from rest_framework.routers import DefaultRouter
from criterion_module.views.kpi_view import KPIViewSet
router = DefaultRouter()

router.register('', KPIViewSet, basename='kpi')

urlpatterns = router.urls