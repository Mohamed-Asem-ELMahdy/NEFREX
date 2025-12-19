from django.urls import path
from rest_framework.routers import DefaultRouter
from criterion_module.views.target_view import TargetViewSet
router = DefaultRouter()

router.register('', TargetViewSet, basename='target')

urlpatterns = router.urls