from django.urls import path
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
from criterion_module.views.capability_view import CapabilityViewSet

router.register('', CapabilityViewSet, basename='capability')

urlpatterns = router.urls