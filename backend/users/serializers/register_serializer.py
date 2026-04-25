from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from users.models import CustomUser


class UserRegisterSerializer(serializers.Serializer):
    email = serializers.EmailField(
        required=True,
        validators=[
            UniqueValidator(queryset=CustomUser.objects.all(), message='A user with this email already exists.')
        ],
    )

    username = serializers.CharField(
        max_length=50,
        required=True,
        validators=[
            UniqueValidator(queryset=CustomUser.objects.all(), message='A user with this username already exists.')
        ],
    )

    password = serializers.CharField(
        min_length=8,
    )

    password2 = serializers.CharField()

    status = serializers.CharField(default='pending')

    def validate(self, attrs):

        attrs['username'] = attrs['username'].lower()
        attrs['email'] = attrs['email'].lower()

        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError('Passwords are different.')
        return attrs
