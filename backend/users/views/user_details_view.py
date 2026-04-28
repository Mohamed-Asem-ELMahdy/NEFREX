from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from users.selectors.user_selector import get_all_users, get_user_by_id
from users.serializers.user_serializer import UserDataSerializer


class UserDetailsView(APIView):
    @extend_schema(
        tags=['Users'],
        summary='Get user details',
        description='Retrieve details of a specific user by their ID.',
        responses={200: UserDataSerializer, 404: 'User not found'},
    )
    def get(self, request, id):
        user = get_user_by_id(id)
        if user is None:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = UserDataSerializer(user)
        return Response(serializer.data)


class UsersListView(APIView):
    @extend_schema(
        tags=['Users'],
        summary='List all users',
        description='Retrieve a list of all users in the system.',
        responses={200: UserDataSerializer(many=True)},
    )
    def get(self, request):
        users = get_all_users()
        serializer = UserDataSerializer(users, many=True)
        return Response(serializer.data)
