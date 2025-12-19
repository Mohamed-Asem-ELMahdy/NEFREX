from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),
    path('mvp/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('mvp/schema/swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'),name='swagger-ui'),
    path('mvp/schema/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
    path('mvp/', include('criterion_module.urls')),
    
]
