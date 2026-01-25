from django.contrib import admin
from django.urls import include, path
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse


api_v1_patterns = [
    path('criteria/', include('criteria.urls')),
]


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include(api_v1_patterns)),
]


# Error handlers
@csrf_exempt
def handler400(request, exception=None):
    return JsonResponse({'error': 'Bad Request'}, status=400)


@csrf_exempt
def handler403(request, exception=None):
    return JsonResponse({'error': 'Forbidden'}, status=403)


@csrf_exempt
def handler404(request, exception=None):
    return JsonResponse({'error': 'Not Found'}, status=404)


@csrf_exempt
def handler500(request):
    return JsonResponse({'error': 'Internal Server Error'}, status=500)

