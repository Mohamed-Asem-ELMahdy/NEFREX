import logging

from drf_spectacular.utils import OpenApiResponse, extend_schema

from attachments.dtos.evidence import EvidenceFilterDTO
from attachments.models import Evidence
from attachments.selectors.evidence import get_evidence_files
from attachments.serializers.evidence import (
    EvidenceDetailSerializer,
    EvidenceUpdateSerializer,
    EvidenceUploadSerializer,
)
from attachments.serializers.evidence_query_filter import EvidenceQueryFilterSerializer
from attachments.services import evidence_service
from attachments.views.attachment import AttachmentDetailView, AttachmentDownloadView, AttachmentListView

logger = logging.getLogger(__name__)


class EvidenceFilterMixin:
    def get_filter_dto(self, request) -> EvidenceFilterDTO:
        filter_serializer = EvidenceQueryFilterSerializer(data=request.query_params)
        filter_serializer.is_valid(raise_exception=True)
        validated_data = filter_serializer.validated_data
        return EvidenceFilterDTO(**validated_data)


class EvidenceListView(EvidenceFilterMixin, AttachmentListView):
    service = evidence_service
    upload_serializer_class = EvidenceUploadSerializer
    detail_serializer_class = EvidenceDetailSerializer

    def get_queryset(self, request):
        filter_dto = self.get_filter_dto(request)
        return get_evidence_files(evidence_filter_dto=filter_dto)

    @extend_schema(
        tags=['Evidence'],
        summary='List all evidences',
        parameters=[EvidenceQueryFilterSerializer],
        responses={
            200: OpenApiResponse(response=EvidenceDetailSerializer(many=True)),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request):
        return super().get(request)

    @extend_schema(
        tags=['Evidence'],
        summary='Upload a new evidence file',
        request=EvidenceUploadSerializer,
        responses={
            201: OpenApiResponse(response=EvidenceDetailSerializer),
            400: OpenApiResponse(description='Invalid data provided'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def post(self, request):
        return super().post(request)


class EvidenceDetailView(AttachmentDetailView):
    service = evidence_service
    detail_serializer_class = EvidenceDetailSerializer
    update_serializer_class = EvidenceUpdateSerializer

    def get_object(self, file_id):
        return Evidence.objects.select_related('observation', 'uploaded_by').get(id=file_id)

    @extend_schema(
        tags=['Evidence'],
        summary='Get evidence by id',
        responses={
            200: OpenApiResponse(response=EvidenceDetailSerializer),
            404: OpenApiResponse(description='Evidence not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request, file_id):
        return super().get(request, file_id)

    @extend_schema(
        tags=['Evidence'],
        summary='Update evidence',
        request=EvidenceUpdateSerializer,
        responses={
            200: OpenApiResponse(response=EvidenceDetailSerializer),
            400: OpenApiResponse(description='Invalid data provided'),
            404: OpenApiResponse(description='Evidence not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def patch(self, request, file_id):
        return super().patch(request, file_id)

    @extend_schema(
        tags=['Evidence'],
        summary='Delete evidence by id',
        responses={
            204: OpenApiResponse(description='Evidence deleted successfully'),
            404: OpenApiResponse(description='Evidence not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def delete(self, request, file_id):
        return super().delete(request, file_id)


class EvidenceDownloadView(AttachmentDownloadView):
    service = evidence_service

    def get_object(self, file_id):
        return Evidence.objects.select_related('observation', 'uploaded_by').get(id=file_id)

    @extend_schema(
        tags=['Evidence'],
        summary='Download evidence file',
        responses={
            200: OpenApiResponse(description='Evidence file downloaded successfully'),
            404: OpenApiResponse(description='Evidence not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request, file_id):
        return super().get(request, file_id)
