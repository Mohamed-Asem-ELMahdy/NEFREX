from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from kpis.models.academic_term_model import AcademicTerm
from kpis.selectors.academic_term_selectors import academic_term_list, get_academic_term_by_name
from kpis.serializers.academic_term_serializer import (
    AcademicTermCreateSerializer,
    AcademicTermOutputSerializer,
    AcademicTermUpdateSerializer,
)
from kpis.services.academic_term_service import delete_academic_term, update_academic_term


class AcademicTermListCreateAPI(APIView):
    @extend_schema(
        tags=['Academic Terms'],
        summary='List all academic terms',
        description='Retrieve a list of all academic terms in the system.',
        responses={
            200: OpenApiResponse(
                response=AcademicTermOutputSerializer(many=True),
                description='List of academic terms retrieved successfully',
            )
        },
    )
    def get(self, request):
        """Retrieve all academic terms"""
        academic_terms = academic_term_list()
        serializer = AcademicTermOutputSerializer(academic_terms, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=['Academic Terms'],
        summary='Create a new academic term',
        description='Create a new academic term with specified details.',
        request=AcademicTermCreateSerializer,
        responses={
            201: OpenApiResponse(
                response=AcademicTermOutputSerializer, description='Academic term created successfully'
            ),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def post(self, request):
        """Create a new academic term"""
        serializer = AcademicTermCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        academic_term = AcademicTerm.objects.create(**serializer.validated_data)
        return Response(AcademicTermOutputSerializer(academic_term).data, status=status.HTTP_201_CREATED)


class AcademicTermDetailAPI(APIView):
    @extend_schema(
        tags=['Academic Terms'],
        summary='Retrieve an academic term',
        description='Get details of a specific academic term by its name.',
        responses={
            200: OpenApiResponse(
                response=AcademicTermOutputSerializer, description='Academic term details retrieved successfully'
            ),
            404: OpenApiResponse(description='Academic term not found'),
        },
    )
    def get(self, request, name):
        instance = get_academic_term_by_name(name)
        if not instance:
            return Response({'message': 'Academic Term Not Found'}, status=status.HTTP_404_NOT_FOUND)
        serializer = AcademicTermOutputSerializer(instance)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=['Academic Terms'],
        summary='Update an academic term',
        description='Partially update an existing academic term.',
        request=AcademicTermUpdateSerializer,
        responses={
            200: OpenApiResponse(
                response=AcademicTermOutputSerializer, description='Academic term updated successfully'
            ),
            404: OpenApiResponse(description='Academic term not found'),
            400: OpenApiResponse(description='Validation error'),
        },
    )
    def patch(self, request, name):
        """Update an existing academic term"""
        instance = get_academic_term_by_name(name)
        if not instance:
            return Response({'details': 'Academic Term Not Found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = AcademicTermUpdateSerializer(instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        updated_term = update_academic_term(instance, **serializer.validated_data)
        return Response(AcademicTermOutputSerializer(updated_term).data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=['Academic Terms'],
        summary='Delete an academic term',
        description='Delete an academic term from the system.',
        responses={
            204: OpenApiResponse(description='Academic term deleted successfully'),
            404: OpenApiResponse(description='Academic term not found'),
        },
    )
    def delete(self, request, name):
        """Delete an academic term"""
        instance = get_academic_term_by_name(name)
        if not instance:
            return Response({'details': 'Academic Term Not Found'}, status=status.HTTP_404_NOT_FOUND)
        delete_academic_term(instance)
        return Response({'details': 'academic term deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
