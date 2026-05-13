from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.shortcuts import render
from django.urls import include, path, re_path
from django.views.static import serve
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

api_v1_patterns = [
    path('criteria/', include('criteria.urls')),
    path('kpis/', include('kpis.urls')),
    path('accounts/', include('organization.urls')),
    path('users/', include('users.urls')),
    path('tasks/', include('tasks.urls')),
    path('attachments/', include('attachments.urls')),
]


def spa_view(request):
    if (settings.FRONTEND_DIST_DIR / 'index.html').exists():
        return render(request, 'index.html')

    return JsonResponse(
        {
            'message': 'NEFREX backend is running',
            'docs': '/api/docs/',
            'schema': '/api/schema/',
            'frontend': 'Build not found yet. startup.sh will generate front/dist during startup.',
        }
    )


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include(api_v1_patterns)),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    # Django static files (admin CSS/JS)
    re_path(r'^static/(?P<path>.*)$', serve, {'document_root': str(settings.STATIC_ROOT)}),
    re_path(r'^assets/(?P<path>.*)$', serve, {'document_root': str(settings.FRONTEND_DIST_DIR / 'assets')}),
    # Serve static files from public folder (images, favicon, etc.)
    re_path(
        r'^(?P<path>.*\.(png|jpg|jpeg|gif|ico|svg|webp|woff|woff2|ttf|eot|pdf))$',
        serve,
        {'document_root': str(settings.FRONTEND_DIST_DIR)},
    ),
    re_path(r'^(?!api/|admin/|static/).*$', spa_view, name='spa'),
]
