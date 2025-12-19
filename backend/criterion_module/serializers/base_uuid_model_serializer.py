from rest_framework import serializers


class BaseUUIDModelSerializer(serializers.ModelSerializer):
    """
    Base serializer for models that extend BaseUUIDModel.
    Provides common field definitions and validation logic.
    """

    id = serializers.UUIDField(read_only=True)
    code = serializers.CharField(max_length=100)
    creates_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)

    def validate_code(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("Code cannot be empty.")
        
        return value.strip()
