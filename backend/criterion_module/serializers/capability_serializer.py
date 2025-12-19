from criterion_module.models.capability import Capability
from criterion_module.serializers.kpi_serializer import KPISerializer
from criterion_module.serializers.base_uuid_model_serializer import BaseUUIDModelSerializer

class CapabilitySerializer(BaseUUIDModelSerializer):
    kpis = KPISerializer(many = True,read_only =True )
    class Meta:
        model = Capability
        fields = (
            "id",
            "code",
            "name",
            "description",
            "criterion",
            "kpis",
            "creates_at",
            "updated_at",
        )
        read_only_fields = ("id", "creates_at", "updated_at")

        