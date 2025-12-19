from django.urls import path,include
from rest_framework.routers import DefaultRouter

from criterion_module.urls import capability_urls
from criterion_module.urls import criterion_urls
from criterion_module.urls import target_urls
from criterion_module.urls import kpi_urls
from criterion_module.urls import measurement_unit_urls

router = DefaultRouter()
urlpatterns = [
    path('', include(router.urls)),
    path('capability/', include(capability_urls)),
    path('criterion/', include(criterion_urls)),
    path('target', include(target_urls)),
    path('kpi', include(kpi_urls)),
    path('measurement-unit', include(measurement_unit_urls))
]