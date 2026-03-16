from rest_framework import serializers
from users.models import CustomUser


class UserOrganizationSerializer(serializers.Serializer):
    user_id = serializers.SlugRelatedField(
        'id',
        queryset=CustomUser.objects.all(),
        many=True,
        required=True,
    )
