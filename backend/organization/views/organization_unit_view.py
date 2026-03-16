from drf_spectacular.utils import extend_schema
from organization.selectors.organization_unit_selectors import get_organization_by_id, organization_unit_list
from organization.serializers.organization_unit_serializer import (
    OrganizationUnitInputSerializer,
    OrganizationUnitOutputSerializer,
    OrganizationUnitUpdateSerializer,
)
from organization.service.organization_unit_service import (
    create_organization_unit,
    delete_organization_unit,
    update_organization_unit,
)
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView


class OrganizationUnitCreateListView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        summary='Liadd_user_to_orgst all organization units',
        description='Retrieve a list of all organization units in the system.',
        responses={200: OrganizationUnitOutputSerializer(many=True), 404: 'No organization units found'},
    )
    def get(self, request):
        """List all organization units"""
        units = organization_unit_list()
        serializer = OrganizationUnitOutputSerializer(units, many=True)
        return Response(serializer.data)

    @extend_schema(
        tags=['Organization Units'],
        summary='Create a new organization unit',
        description='Create a new organization unit with the specified details.',
        request=OrganizationUnitInputSerializer,
        responses={201: OrganizationUnitOutputSerializer, 400: 'Invalid input'},
    )
    def post(self, request):
        """Create a new organization unit"""
        data = request.data
        serializer = OrganizationUnitInputSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        instance = create_organization_unit(**serializer.validated_data)
        return Response(OrganizationUnitOutputSerializer(instance).data, status=status.HTTP_201_CREATED)


class OrganizationDetailView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        summary='Retrieve an organization unit',
        description='Get details of a specific organization unit by its id.',
        responses={200: OrganizationUnitOutputSerializer, 404: 'Organization unit not found'},
    )
    def get(self, request, org_id):

        org_unit = get_organization_by_id(org_id)

        if org_unit:
            serializer = OrganizationUnitOutputSerializer(org_unit)
            return Response(serializer.data)
        return Response({'details': f'No unit with this id : {org_id}'}, status=status.HTTP_404_NOT_FOUND)

    @extend_schema(
        tags=['Organization Units'],
        summary='Update an organization unit',
        description='Update an existing organization unit with new details.',
        request=OrganizationUnitUpdateSerializer,
        responses={200: OrganizationUnitOutputSerializer, 404: 'Organization unit not found'},
    )
    def patch(self, request, org_id):

        org_unit = get_organization_by_id(org_id)

        if not org_unit:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)

        serializer = OrganizationUnitUpdateSerializer(org_unit, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        instance = update_organization_unit(org_unit, **serializer.validated_data)
        return Response(OrganizationUnitOutputSerializer(instance).data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=['Organization Units'],
        summary='Delete an organization unit',
        description='Delete an organization unit from the system.',
        responses={204: 'Organization unit deleted successfully', 404: 'Organization unit not found'},
    )
    def delete(self, request, org_id):
        org_unit = get_organization_by_id(org_id)
        if not org_unit:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)
        delete_organization_unit(org_unit)
        return Response(status=status.HTTP_204_NO_CONTENT)
