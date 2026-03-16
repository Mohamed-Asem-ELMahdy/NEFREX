from drf_spectacular.utils import extend_schema
from organization.selectors.organization_unit_selectors import get_organization_by_id
from organization.serializers.kpi_organization_serializer import KPIOrganizationSerializer
from organization.service.kpi_org_service import add_kpi_to_org, remove_kpi_from_org
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView


class AddKPIToOrganizationView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        request=KPIOrganizationSerializer,
        responses={status.HTTP_200_OK: KPIOrganizationSerializer},
    )
    def post(self, request, org_id):

        org_unit = get_organization_by_id(org_id)

        if org_unit is None:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)

        serializer = KPIOrganizationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        kpis = serializer.validated_data['kpi_code']

        add_kpi_to_org(org_unit=org_unit, kpis=kpis)
        return Response({'message': f'kpi added to {org_unit.name} successfully'}, status=status.HTTP_201_CREATED)


class RemoveKPIFromOrganizationView(APIView):
    @extend_schema(
        tags=['Organization Units'],
        request=KPIOrganizationSerializer,
        responses={status.HTTP_200_OK: KPIOrganizationSerializer},
    )
    def patch(self, request, org_id):
        org_unit = get_organization_by_id(org_id)

        if org_unit is None:
            return Response({'detail': f'No unit with this id: {org_id}'}, status=status.HTTP_404_NOT_FOUND)

        serializer = KPIOrganizationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        kpis = serializer.validated_data['kpi_code']

        remove_kpi_from_org(org_unit=org_unit, kpis=kpis)

        return Response({'message': f'KPI removed from {org_unit.name} successfully'}, status=status.HTTP_200_OK)
