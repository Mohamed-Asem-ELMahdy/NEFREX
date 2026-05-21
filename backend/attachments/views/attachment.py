import logging

from django.http import FileResponse
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from utils.responses import ErrorResponse

logger = logging.getLogger(__name__)


class AttachmentListView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    service = None
    upload_serializer_class = None
    detail_serializer_class = None

    def get(self, request):
        qs = self.get_queryset(request)
        serializer = self.detail_serializer_class(qs, many=True, context={'request': request})
        return Response({'data': serializer.data}, status=200)

    def post(self, request):
        serializer = self.upload_serializer_class(data=request.data)
        if not serializer.is_valid():
            return ErrorResponse.validation_error('Invalid data', field_errors=serializer.errors)

        metadata = serializer.validated_data
        file = metadata.pop('file')

        try:
            instance = self.service.upload(user=request.user, file=file, metadata=metadata)
        except ValueError as e:
            return ErrorResponse.bad_request(str(e))
        except Exception as e:
            logger.exception(f'Upload failed: {e}')
            return ErrorResponse.server_error('Upload failed')

        return Response(
            data=self.detail_serializer_class(instance, context={'request': request}).data,
            status=201,
        )

    def get_queryset(self, request):
        """Override in subclass for custom filtering."""
        return self.service.model_class.objects.all()


class AttachmentDetailView(APIView):
    permission_classes = [IsAuthenticated]

    service = None
    detail_serializer_class = None
    update_serializer_class = None

    def get_object(self, file_id):
        return self.service.model_class.objects.get(id=file_id)

    def get(self, request, file_id):
        try:
            instance = self.get_object(file_id)
        except self.service.model_class.DoesNotExist:
            return ErrorResponse.not_found('Attachment')

        return Response({'data': self.detail_serializer_class(instance, context={'request': request}).data})

    def patch(self, request, file_id):
        serializer = self.update_serializer_class(data=request.data, partial=True)
        if not serializer.is_valid():
            return ErrorResponse.validation_error('Invalid data', field_errors=serializer.errors)

        try:
            instance = self.service.update(user=request.user, instance_id=file_id, data=serializer.validated_data)
        except self.service.model_class.DoesNotExist:
            return ErrorResponse.not_found('Attachment')
        except ValueError as e:
            return ErrorResponse.bad_request(str(e))
        except Exception as e:
            logger.exception(f'Update failed: {e}')
            return ErrorResponse.server_error('Update failed')

        return Response({'data': self.detail_serializer_class(instance, context={'request': request}).data})

    def delete(self, request, file_id):
        try:
            self.service.delete(user=request.user, instance_id=file_id)
        except self.service.model_class.DoesNotExist:
            return ErrorResponse.not_found('Attachment')
        except Exception as e:
            logger.exception(f'Delete failed: {e}')
            return ErrorResponse.server_error('Delete failed')

        return Response(status=204)


class AttachmentDownloadView(APIView):
    permission_classes = [IsAuthenticated]
    service = None

    def get_object(self, file_id):
        return self.service.model_class.objects.get(id=file_id)

    def get(self, request, file_id):
        try:
            instance = self.get_object(file_id)
        except self.service.model_class.DoesNotExist:
            return ErrorResponse.not_found('Attachment')
        try:
            file_handle = instance.file.open('rb')
            file_name = instance.display_name

            return FileResponse(file_handle, as_attachment=True, filename=file_name)
        except FileNotFoundError:
            logger.exception(f'File not found: {instance.file.name}')
            return ErrorResponse.not_found('File', 'Attachment might be deleted')

        except Exception as e:
            logger.exception(f'Download failed: {e}')
            return ErrorResponse.server_error('Download failed')
