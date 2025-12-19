from rest_framework import viewsets
from criterion_module.models.target import Target
from criterion_module.serializers.target_serializer import TargetSerializer
from drf_spectacular.utils import extend_schema_view, extend_schema


@extend_schema_view(
    list=extend_schema(tags=["Target"]),
    retrieve=extend_schema(tags=["Target"]),
    create=extend_schema(tags=["Target"]),
    update=extend_schema(tags=["Target"]),
    partial_update=extend_schema(tags=["Target"]),
    destroy=extend_schema(tags=["Target"]),
)

class TargetViewSet(viewsets.ModelViewSet):
    queryset = Target.objects.all()
    serializer_class = TargetSerializer

