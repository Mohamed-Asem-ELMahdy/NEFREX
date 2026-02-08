from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from criteria.selectors.capability_selectors import (
    capability_list,
    get_capability_by_code,
)
from criteria.serializers.capability_serializer import (
    CapababilityOutputSerializer,
    CapabilityInputSerializer,
)
from criteria.service.capability_service import (
    create_capability,
    delete_capability,
    update_capability,
)


class CapabilityListCreateAPI(APIView):
    def get(self, request):
        capabilities = capability_list()
        serializer = CapababilityOutputSerializer(capabilities, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = CapabilityInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        capability = create_capability(**serializer.validated_data)
        return Response(
            CapababilityOutputSerializer(capability).data,
            status=status.HTTP_201_CREATED,
        )


class CapabilityDetailAPI(APIView):
    def get(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response(
                {'detail': f'Capability {code} not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(CapababilityOutputSerializer(capability).data)

    def patch(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response(
                {'detail': f'Capability {code} not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = CapabilityInputSerializer(data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        updated_cap = update_capability(instance=capability, data=serializer.validated_data)
        return Response(CapababilityOutputSerializer(updated_cap).data)

    def delete(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response(
                {'detail': f'Capability {code} not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        delete_capability(instance=capability)
        return Response(
            {'message': 'Capability deactivated successfully'},
            status=status.HTTP_204_NO_CONTENT,
        )
