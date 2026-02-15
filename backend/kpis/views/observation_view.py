from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from kpis.selectors.observation_selectors import get_all_observations, get_observation_by_id
from kpis.serializers.observation_serializer import ObservationInputSerializer, ObservationOutputSerializer
from kpis.services.observation_service import create_observation, delete_observation, update_observation
from utils.responses import ErrorResponse, SuccessResponse


class ObservationCreateListView(APIView):
    """
    List all observations or create a new observation.
    """

    @extend_schema(
        tags=['Observations'],
        summary='List all observations',
        description='Retrieve a list of all observations in the system. Observations are data points used in KPI calculations.',
        responses={
            200: OpenApiResponse(
                response=ObservationOutputSerializer(many=True),
                description='List of observations retrieved successfully',
            )
        },
    )
    def get(self, request):
        """Get all observations."""
        observations = get_all_observations()
        serializer = ObservationOutputSerializer(observations, many=True)
        return Response(serializer.data)

    @extend_schema(
        tags=['Observations'],
        summary='Create a new observation',
        description='Create a new observation record. Observations are linked to KPIs and academic terms for value calculations.',
        request=ObservationInputSerializer,
        responses={
            201: OpenApiResponse(response=ObservationOutputSerializer, description='Observation created successfully'),
            400: OpenApiResponse(description='Validation error - invalid data provided'),
        },
    )
    def post(self, request):
        """Create a new observation."""
        serializer = ObservationInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        observation = create_observation(**serializer.validated_data)
        return SuccessResponse.created(
            ObservationOutputSerializer(observation).data,
            message=f"Observation '{observation.name}' created successfully",
        )


class ObservationDetailView(APIView):
    """
    Retrieve, update, or delete a specific observation.
    """

    @extend_schema(
        tags=['Observations'],
        summary='Retrieve an observation',
        description='Get detailed information about a specific observation by its unique ID.',
        responses={
            200: OpenApiResponse(
                response=ObservationOutputSerializer, description='Observation details retrieved successfully'
            ),
            404: OpenApiResponse(description='Observation not found'),
        },
    )
    def get(self, request, observation_id):
        """Get a specific observation by ID."""
        observation = get_observation_by_id(observation_id)

        if observation is None:
            return ErrorResponse.not_found('Observation', observation_id)

        serializer = ObservationOutputSerializer(observation)
        return Response(serializer.data)

    @extend_schema(
        tags=['Observations'],
        summary='Update an observation',
        description='Partially update an existing observation. Only provided fields will be updated.',
        request=ObservationInputSerializer,
        responses={
            200: OpenApiResponse(response=ObservationOutputSerializer, description='Observation updated successfully'),
            404: OpenApiResponse(description='Observation not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def patch(self, request, observation_id):
        """Partially update an observation."""
        observation = get_observation_by_id(observation_id)
        if not observation:
            return ErrorResponse.not_found('Observation', observation_id)

        serializer = ObservationInputSerializer(data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        observation = update_observation(observation=observation, **serializer.validated_data)
        return Response(ObservationOutputSerializer(observation).data)

    @extend_schema(
        tags=['Observations'],
        summary='Delete an observation',
        description='Remove an observation from the system. This may affect KPI calculations.',
        responses={
            204: OpenApiResponse(description='Observation deleted successfully'),
            404: OpenApiResponse(description='Observation not found'),
        },
    )
    def delete(self, request, observation_id):
        """Delete an observation."""
        observation = get_observation_by_id(observation_id)
        if not observation:
            return ErrorResponse.not_found('Observation', observation_id)

        delete_observation(observation=observation)
        return SuccessResponse.deleted('Observation', observation_id)
