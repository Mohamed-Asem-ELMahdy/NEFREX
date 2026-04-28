from rest_framework import serializers

from users.models import CustomUser


class UserDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ('id', 'username', 'org_unit')
