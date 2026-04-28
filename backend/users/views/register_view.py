from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from users.serializers.register_serializer import UserRegisterSerializer
from users.services.register_service import register_user


class RegisterAPI(APIView):
    @extend_schema(
        tags=['Users'],
        summary='Register a new user',
        description='Register a new user in the system.',
        request=UserRegisterSerializer,
        responses={201: 'User created successfully'},
    )
    def post(self, request):
        # TODO: add registration failure handling and inform frontend team with the update
        serializer = UserRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data
        data.pop('password2')

        user = register_user(**data)

        return Response({'message': f'User {user.username} created successfully'}, status=status.HTTP_201_CREATED)
