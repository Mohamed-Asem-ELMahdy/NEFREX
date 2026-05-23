import logging

from drf_spectacular.utils import OpenApiResponse, extend_schema

from attachments.dtos import ReportFilterDTO
from attachments.models.report import Report
from attachments.selectors import get_report_files
from attachments.serializers import (
    ReportDetailSerializer,
    ReportQueryFilterSerializer,
    ReportUpdateSerializer,
    ReportUploadSerializer,
)
from attachments.services import report_service
from attachments.views.attachment import AttachmentDetailView, AttachmentDownloadView, AttachmentListView

logger = logging.getLogger(__name__)


class ReportFilterMixin:
    def get_filter_dto(self, request) -> ReportFilterDTO:
        filter_serializer = ReportQueryFilterSerializer(data=request.query_params)
        filter_serializer.is_valid(raise_exception=True)
        validated_data = filter_serializer.validated_data
        return ReportFilterDTO(**validated_data)


class ReportListView(ReportFilterMixin, AttachmentListView):
    service = report_service
    upload_serializer_class = ReportUploadSerializer
    detail_serializer_class = ReportDetailSerializer

    def get_queryset(self, request):
        filter_dto = self.get_filter_dto(request)
        return get_report_files(report_filter_dto=filter_dto)

    @extend_schema(
        tags=['Report'],
        summary='List all reports',
        parameters=[ReportQueryFilterSerializer],
        responses={
            200: OpenApiResponse(response=ReportDetailSerializer(many=True)),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request):
        return super().get(request)

    @extend_schema(
        tags=['Report'],
        summary='Upload a new report file',
        request=ReportUploadSerializer,
        responses={
            201: OpenApiResponse(response=ReportDetailSerializer),
            400: OpenApiResponse(description='Invalid data provided'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def post(self, request):
        return super().post(request)


class ReportDetailView(AttachmentDetailView):
    service = report_service
    detail_serializer_class = ReportDetailSerializer
    update_serializer_class = ReportUpdateSerializer

    def get_object(self, file_id):
        return Report.objects.select_related('uploaded_by').get(id=file_id)

    @extend_schema(
        tags=['Report'],
        summary='Get report by id',
        responses={
            200: OpenApiResponse(response=ReportDetailSerializer),
            404: OpenApiResponse(description='Report not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request, file_id):
        return super().get(request, file_id)

    @extend_schema(
        tags=['Report'],
        summary='Update report',
        request=ReportUpdateSerializer,
        responses={
            200: OpenApiResponse(response=ReportDetailSerializer),
            400: OpenApiResponse(description='Invalid data provided'),
            404: OpenApiResponse(description='Report not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def patch(self, request, file_id):
        return super().patch(request, file_id)

    @extend_schema(
        tags=['Report'],
        summary='Delete report by id',
        responses={
            204: OpenApiResponse(description='Report deleted successfully'),
            404: OpenApiResponse(description='Report not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def delete(self, request, file_id):
        return super().delete(request, file_id)


class ReportDownloadView(AttachmentDownloadView):
    service = report_service

    def get_object(self, file_id):
        return Report.objects.select_related('uploaded_by').get(id=file_id)

    @extend_schema(
        tags=['Report'],
        summary='Download report file',
        responses={
            200: OpenApiResponse(description='Report file downloaded successfully'),
            404: OpenApiResponse(description='Report not found'),
            401: OpenApiResponse(description='Unauthorized'),
        },
    )
    def get(self, request, file_id):
        return super().get(request, file_id)
