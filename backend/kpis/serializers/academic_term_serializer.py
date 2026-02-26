from core.enums import ObjectStatus
from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from kpis.models import AcademicTerm
from kpis.selectors.academic_term_selectors import (
    get_academic_term_by_date,
)


class AcademicTermOutputSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicTerm
        fields = ('id', 'name_ar', 'name', 'start_date', 'end_date', 'status')


class AcademicTermCreateSerializer(serializers.Serializer):
    name_ar = serializers.CharField(
        required=True,
        allow_null=False,
        validators=[
            UniqueValidator(
                queryset=AcademicTerm.objects.all(),
                message='An Academic Term with this Arabic name already exists.',
            )
        ],
    )
    name = serializers.CharField(
        required=True,
        allow_null=False,
        validators=[
            UniqueValidator(
                queryset=AcademicTerm.objects.all(),
                message='An Academic Term with this English name already exists.',
            )
        ],
    )
    start_date = serializers.DateField(required=True, allow_null=False)
    end_date = serializers.DateField(required=True, allow_null=False)

    def validate(self, data):
        start_date = data.get('start_date')
        end_date = data.get('end_date')

        if start_date >= end_date:
            raise serializers.ValidationError('start_date must be before end_date.')

        if get_academic_term_by_date(start_date, end_date):
            raise serializers.ValidationError('An Academic Term with this date range already exists.')

        data['name_ar'] = data['name_ar'].strip()
        data['name'] = data['name'].strip().lower()

        return data


class AcademicTermUpdateSerializer(serializers.Serializer):
    name_ar = serializers.CharField(
        required=False,
        allow_null=False,
        validators=[
            UniqueValidator(
                queryset=AcademicTerm.objects.all(),
                message='An Academic Term with this Arabic name already exists.',
            )
        ],
    )
    name = serializers.CharField(
        required=False,
        allow_null=False,
        validators=[
            UniqueValidator(
                queryset=AcademicTerm.objects.all(),
                message='An Academic Term with this English name already exists.',
            )
        ],
    )
    start_date = serializers.DateField(required=False)
    end_date = serializers.DateField(required=False)
    status = serializers.CharField(max_length=10, default=ObjectStatus.ACTIVE)

    def validate(self, data):
        instance = getattr(self, 'instance', None)

        start_date = data.get('start_date', instance.start_date if instance else None)
        end_date = data.get('end_date', instance.end_date if instance else None)

        if start_date and end_date and start_date >= end_date:
            raise serializers.ValidationError('start_date must be before end_date.')

        if 'name_ar' in data and isinstance('name_ar', str):
            data['name_ar'] = data['name_ar'].strip()
        if 'name' in data and isinstance('name', str):
            data['name'] = data['name'].strip().lower()

        return data
