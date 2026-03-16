from drf_spectacular.utils import extend_schema
from organization.selectors.organization_unit_selectors import get_organization_by_id
from organization.serializers.user_organization_serializer import UserOrganizationSerializer
from organization.service.user_org_service import add_user_to_org, remove_user_from_org
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView


class AddUserToOrganizationView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        summary='Add a user to an organization unit',
        description='Add a user to an existing organization unit.',
        request=UserOrganizationSerializer,
        responses={201: 'User added to organization unit successfully', 404: 'Organization unit or user not found'},
    )
    def post(self, request, org_id):

        org_unit = get_organization_by_id(org_id)
        if org_unit is None:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserOrganizationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        add_user_to_org(org_unit=org_unit, users=serializer.validated_data['user_id'])
        return Response({'message': f'user added to {org_unit.name} successfully'}, status=status.HTTP_201_CREATED)


class RemoveUserFromOrganizationView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        summary='Remove a user from an organization unit',
        description='Remove a user from an existing organization unit.',
        request=UserOrganizationSerializer,
        responses={204: 'User removed from organization unit successfully', 404: 'Organization unit or user not found'},
    )
    def patch(self, request, org_id):

        org_unit = get_organization_by_id(org_id)
        if org_unit is None:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserOrganizationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        remove_user_from_org(org_unit=org_unit, users=serializer.validated_data['user_id'])
        return Response({'message': f'user removed to {org_unit.name} successfully'}, status=status.HTTP_201_CREATED)
