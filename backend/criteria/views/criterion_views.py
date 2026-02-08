from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from criteria.selectors.criterion_selectors import criterion_list, get_criterion_by_code
from criteria.serializers import CriterionInputSerializer, CriterionOutputSerializer
from criteria.service.criterion_service import (
    create_criterion,
    delete_criterion,
    update_criterion,
)


class CriterionListCreateAPI(APIView):
    def get(self, request):
        criterions = criterion_list()
        data = CriterionOutputSerializer(criterions, many=True).data
        return Response(data)

    def post(self, request):
        serializer = CriterionInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)  # Returns clean 400 errors to frontend

        instance = create_criterion(**serializer.validated_data)
        return Response(CriterionOutputSerializer(instance).data, status=status.HTTP_201_CREATED)


class CriterionDetailAPI(APIView):
    def get(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)
        return Response(CriterionOutputSerializer(instance).data)

    def patch(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = CriterionInputSerializer(data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        updated_instance = update_criterion(instance=instance, data=serializer.validated_data)
        return Response(CriterionOutputSerializer(updated_instance).data)

    def delete(self, request, criterion_code):
        instance = get_criterion_by_code(code=criterion_code)
        if not instance:
            return Response({'detail': 'Criterion not found'}, status=status.HTTP_404_NOT_FOUND)

        delete_criterion(instance=instance)
        return Response(
            {'details': 'Criterion Deleted Successfully'},
            status=status.HTTP_204_NO_CONTENT,
        )
