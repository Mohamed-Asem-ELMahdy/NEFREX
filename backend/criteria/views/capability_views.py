from criteria.selectors.capability_selectors import capability_list, get_capability_by_code
from criteria.serializers.capability_serializer import CapababilityOutputSerializer, CapabilityInputSerializer
from criteria.service.capability_service import create_capability, delete_capability, update_capability
from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView


class CapabilityListCreateAPI(APIView):
    """
    API endpoint for listing and creating capabilities.
    """

    @extend_schema(
        tags=['Capabilities'],
        summary='List all capabilities',
        description='Retrieve a list of all capabilities in the system. Capabilities represent organizational competencies or skill areas.',
        responses={
            200: OpenApiResponse(
                response=CapababilityOutputSerializer(many=True),
                description='List of capabilities retrieved successfully',
            )
        },
    )
    def get(self, request):
        capabilities = capability_list()
        serializer = CapababilityOutputSerializer(capabilities, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=['Capabilities'],
        summary='Create a new capability',
        description='Create a new capability with a unique code and descriptive name.',
        request=CapabilityInputSerializer,
        responses={
            201: OpenApiResponse(response=CapababilityOutputSerializer, description='Capability created successfully'),
            400: OpenApiResponse(description='Validation error - invalid data provided'),
        },
    )
    def post(self, request):
        serializer = CapabilityInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        capability = create_capability(**serializer.validated_data)
        return Response(CapababilityOutputSerializer(capability).data, status=status.HTTP_201_CREATED)


class CapabilityDetailAPI(APIView):
    """
    API endpoint for retrieving, updating, and deleting a specific capability.
    """

    @extend_schema(
        tags=['Capabilities'],
        summary='Retrieve a capability',
        description='Get detailed information about a specific capability by its unique code.',
        responses={
            200: OpenApiResponse(
                response=CapababilityOutputSerializer, description='Capability details retrieved successfully'
            ),
            404: OpenApiResponse(description='Capability not found'),
        },
    )
    def get(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response({'detail': f'Capability {code} not found.'}, status=status.HTTP_404_NOT_FOUND)

        return Response(CapababilityOutputSerializer(capability).data)

    @extend_schema(
        tags=['Capabilities'],
        summary='Update a capability',
        description='Partially update an existing capability. Only provided fields will be updated.',
        request=CapabilityInputSerializer,
        responses={
            200: OpenApiResponse(response=CapababilityOutputSerializer, description='Capability updated successfully'),
            404: OpenApiResponse(description='Capability not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def patch(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response({'detail': f'Capability {code} not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = CapabilityInputSerializer(instance=capability, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        updated_cap = update_capability(instance=capability, data=serializer.validated_data)
        return Response(CapababilityOutputSerializer(updated_cap).data)

    @extend_schema(
        tags=['Capabilities'],
        summary='Delete a capability',
        description='Deactivate a capability from the system. The capability is soft-deleted and can potentially be restored.',
        responses={
            204: OpenApiResponse(description='Capability deactivated successfully'),
            404: OpenApiResponse(description='Capability not found'),
        },
    )
    def delete(self, request, code):
        capability = get_capability_by_code(code)
        if not capability:
            return Response({'detail': f'Capability {code} not found.'}, status=status.HTTP_404_NOT_FOUND)

        delete_capability(instance=capability)
        return Response({'message': 'Capability deactivated successfully'}, status=status.HTTP_204_NO_CONTENT)
