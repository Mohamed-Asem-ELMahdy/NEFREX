from rest_framework import viewsets
from criterion_module.models.measurement_unit import MeasurementUnit
from criterion_module.serializers.measurement_unit_serializer import MeasurementUnitSerializer
from drf_spectacular.utils import extend_schema_view, extend_schema

@extend_schema_view(
    list=extend_schema(tags=["Measurement unit"]),
    retrieve=extend_schema(tags=["Measurement unit"]),
    create=extend_schema(tags=["Measurement unit"]),
    update=extend_schema(tags=["Measurement unit"]),
    partial_update=extend_schema(tags=["Measurement unit"]),
    destroy=extend_schema(tags=["Measurement unit"]),
)

class MeasurementUnitViewSet(viewsets.ModelViewSet):
    queryset = MeasurementUnit.objects.all()
    serializer_class = MeasurementUnitSerializer

