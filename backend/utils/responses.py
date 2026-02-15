"""
Standardized error response utilities for consistent API error handling.
"""

from typing import Any

from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import status
from rest_framework.exceptions import ValidationError as DRFValidationError
from rest_framework.response import Response


class ErrorResponse:
    @staticmethod
    def not_found(resource: str, identifier: str | None = None) -> Response:
        """Return a 404 error response."""
        message = f'{resource} not found'
        if identifier:
            message += f': {identifier}'

        return Response(
            {'error': 'not_found', 'message': message, 'status_code': 404}, status=status.HTTP_404_NOT_FOUND
        )

    @staticmethod
    def bad_request(message: str, details: dict[str, Any] | None = None) -> Response:
        """Return a 400 error response."""
        response_data = {'error': 'bad_request', 'message': message, 'status_code': 400}

        if details:
            response_data['details'] = details

        return Response(response_data, status=status.HTTP_400_BAD_REQUEST)

    @staticmethod
    def validation_error(message: str, field_errors: dict[str, list] | None = None) -> Response:
        """Return a 400 validation error response."""
        response_data = {'error': 'validation_error', 'message': message, 'status_code': 400}

        if field_errors:
            response_data['field_errors'] = field_errors

        return Response(response_data, status=status.HTTP_400_BAD_REQUEST)

    @staticmethod
    def server_error(message: str = 'An unexpected error occurred', details: str | None = None) -> Response:
        """Return a 500 error response."""
        response_data = {'error': 'server_error', 'message': message, 'status_code': 500}

        if details:
            response_data['details'] = details

        return Response(response_data, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    @staticmethod
    def from_exception(exc: Exception, context: str | None = None) -> Response:
        """Create appropriate error response from exception."""
        if isinstance(exc, DjangoValidationError):
            if hasattr(exc, 'message_dict'):
                return ErrorResponse.validation_error('Validation failed', field_errors=exc.message_dict)
            else:
                message = str(exc.message) if hasattr(exc, 'message') else str(exc)
                return ErrorResponse.validation_error(message)

        elif isinstance(exc, DRFValidationError):
            return ErrorResponse.validation_error(
                'Validation failed', field_errors=exc.detail if isinstance(exc.detail, dict) else {'detail': exc.detail}
            )

        else:
            message = f'{context}: {str(exc)}' if context else str(exc)
            return ErrorResponse.server_error(message)


class SuccessResponse:
    @staticmethod
    def deleted(resource: str, identifier: str | None = None) -> Response:
        """Return a 204 success response for deletion."""
        message = f'{resource} deleted successfully'
        if identifier:
            message += f': {identifier}'

        return Response({'message': message, 'status_code': 204}, status=status.HTTP_204_NO_CONTENT)

    @staticmethod
    def created(data: dict[str, Any], message: str | None = None) -> Response:
        """Return a 201 success response for creation."""
        response_data = data.copy()
        if message:
            response_data['message'] = message

        return Response(response_data, status=status.HTTP_201_CREATED)

    @staticmethod
    def ok(data: dict[str, Any], message: str = '') -> Response:

        response_data = data.copy()
        response_data['message'] = message
        response_data['status_code'] = 200
        return Response(response_data, status=status.HTTP_200_OK)
