from rest_framework import serializers
from decimal import Decimal

from criterion_module.models.criterion import Criterion
from criterion_module.serializers.base_uuid_model_serializer import BaseUUIDModelSerializer


class CriterionSerializer(BaseUUIDModelSerializer):
    class Meta:
        model = Criterion
        fields = (
            "id",
            "code",
            "name",
            "description",
            "creates_at",
            "updated_at",
            "weight",
            "maturity_level",
        )
        read_only_fields = ("id", "creates_at", "updated_at")

