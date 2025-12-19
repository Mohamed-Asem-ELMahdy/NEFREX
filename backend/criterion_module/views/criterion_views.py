from rest_framework import viewsets
from criterion_module.models.criterion import Criterion
from criterion_module.serializers.criterion_serializer import CriterionSerializer
from drf_spectacular.utils import extend_schema_view, extend_schema

@extend_schema_view(
    list=extend_schema(tags=["criterion"]),
    retrieve=extend_schema(tags=["criterion"]),
    create=extend_schema(tags=["criterion"]),
    update=extend_schema(tags=["criterion"]),
    partial_update=extend_schema(tags=["criterion"]),
    destroy=extend_schema(tags=["criterion"]),
)

class CriterionViewSet(viewsets.ModelViewSet):
    queryset = Criterion.objects.all()
    serializer_class = CriterionSerializer
