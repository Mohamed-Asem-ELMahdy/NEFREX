import os

from django.urls import reverse
from rest_framework import serializers
from users.serializers.user_serializer import UserDataSerializer


class BaseAttachmentUploadSerializer(serializers.ModelSerializer):
    file = serializers.FileField(required=True)

    class Meta:
        fields = ['file', 'description', 'description_ar', 'file_type', 'display_name']


class BaseAttachmentUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        fields = ['display_name', 'description', 'description_ar', 'file_type']


class BaseAttachmentDetailSerializer(serializers.ModelSerializer):
    uploaded_by = UserDataSerializer(read_only=True)
    file_url = serializers.SerializerMethodField()
    file_extension = serializers.SerializerMethodField()

    class Meta:
        exclude = ['file']

    def get_file_url(self, obj):
        if not obj:
            return None
        path = reverse(self.download_view_name, kwargs={'file_id': obj.id})
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(path)
        return path

    def get_file_extension(self, obj):
        if not obj.file:
            return ''
        _, extension = os.path.splitext(obj.file.name)
        return extension.lower()
