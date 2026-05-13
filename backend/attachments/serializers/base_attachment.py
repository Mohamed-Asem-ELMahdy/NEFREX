from rest_framework import serializers


class BaseAttachmentUploadSerializer(serializers.ModelSerializer):
    file = serializers.FileField(required=True)

    class Meta:
        fields = ['file', 'description', 'description_ar', 'file_type', 'display_name']


class BaseAttachmentUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        fields = ['display_name', 'description', 'description_ar', 'file_type']


class BaseAttachmentDetailSerializer(serializers.ModelSerializer):
    uploaded_by_id = serializers.ReadOnlyField()
    file_url = serializers.FileField(source='file', read_only=True)

    class Meta:
        exclude = ['uploaded_by', 'file']
