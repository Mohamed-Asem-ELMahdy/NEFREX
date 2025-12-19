from rest_framework import viewsets
from criterion_module.models import KPI
from criterion_module.serializers.kpi_serializer import KPISerializer
from drf_spectacular.utils import extend_schema_view, extend_schema


@extend_schema_view(
    list=extend_schema(tags=["kpi"]),
    retrieve=extend_schema(tags=["kpi"]),
    create=extend_schema(tags=["kpi"]),
    update=extend_schema(tags=["kpi"]),
    partial_update=extend_schema(tags=["kpi"]),
    destroy=extend_schema(tags=["kpi"]),
)

class KPIViewSet(viewsets.ModelViewSet):
    queryset = KPI.objects.all()
    serializer_class = KPISerializer

