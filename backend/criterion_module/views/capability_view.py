from rest_framework import viewsets
from criterion_module.models.capability import Capability
from criterion_module.serializers.capability_serializer import CapabilitySerializer
from drf_spectacular.utils import extend_schema_view, extend_schema
from django.utils.decorators import method_decorator
from django.db import transaction 
@extend_schema_view(
    list=extend_schema(tags=["Capability"]),
    retrieve=extend_schema(tags=["Capability"]),
    create=extend_schema(tags=["Capability"]),
    update=extend_schema(tags=["Capability"]),
    partial_update=extend_schema(tags=["Capability"]),
    destroy=extend_schema(tags=["Capability"]),
)

class CapabilityViewSet(viewsets.ModelViewSet):
    queryset = Capability.objects.all()
    serializer_class = CapabilitySerializer

