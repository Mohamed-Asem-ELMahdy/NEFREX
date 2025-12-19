from django.urls import path
from rest_framework.routers import DefaultRouter
from criterion_module.views.criterion_views import CriterionViewSet
router = DefaultRouter()

router.register('', CriterionViewSet, basename='criterion')

urlpatterns = router.urls