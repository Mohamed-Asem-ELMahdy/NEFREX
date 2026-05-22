import os
import shlex
from pathlib import Path

from . import settings as base_settings
from .settings import *  # noqa: F401,F403

INSTALLED_APPS = list(getattr(base_settings, 'INSTALLED_APPS', []))
MIDDLEWARE = list(getattr(base_settings, 'MIDDLEWARE', []))

SECRET_KEY = os.environ.get('SECRET_KEY', getattr(base_settings, 'SECRET_KEY', ''))

hostname = os.environ.get('WEBSITE_HOSTNAME')
# Allow Azure health check probes (use '*' since we're behind Azure's reverse proxy)
# Azure handles external security; internal probes use various 169.254.x.x IPs
ALLOWED_HOSTS = ['*']
CSRF_TRUSTED_ORIGINS = []
if hostname:
    CSRF_TRUSTED_ORIGINS = [f'https://{hostname}']

DEBUG = False

# ============================================================================
# SECURITY SETTINGS (Production)
# ============================================================================
# HTTPS/SSL
SECURE_SSL_REDIRECT = True  # Redirect HTTP to HTTPS
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')  # Trust Azure's proxy

# HSTS (HTTP Strict Transport Security)
SECURE_HSTS_SECONDS = 31536000  # 1 year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# Cookie security
SESSION_COOKIE_SECURE = True  # Only send over HTTPS
CSRF_COOKIE_SECURE = True  # Only send over HTTPS
SESSION_COOKIE_HTTPONLY = True
CSRF_COOKIE_HTTPONLY = True

# Content security
SECURE_CONTENT_TYPE_NOSNIFF = True  # Prevent MIME sniffing
X_FRAME_OPTIONS = 'DENY'  # Prevent clickjacking
SECURE_BROWSER_XSS_FILTER = True  # XSS filter (legacy browsers)

# ============================================================================
# RATE LIMITING (Admin brute force protection via django-axes)
# ============================================================================
if 'axes' not in INSTALLED_APPS:
    INSTALLED_APPS.append('axes')

if 'axes.middleware.AxesMiddleware' not in MIDDLEWARE:
    # Must be after AuthenticationMiddleware
    MIDDLEWARE.append('axes.middleware.AxesMiddleware')

# Axes configuration
AXES_FAILURE_LIMIT = 5  # Lock after 5 failed attempts
AXES_COOLOFF_TIME = 1  # Lock for 1 hour (in hours)
AXES_LOCK_OUT_BY_COMBINATION_USER_AND_IP = True  # Lock by user+IP combo
AXES_RESET_ON_SUCCESS = True  # Reset counter on successful login
AXES_LOCKOUT_CALLABLE = None  # Use default lockout response
AXES_ENABLED = True

# Add axes backend to authentication backends
AUTHENTICATION_BACKENDS = [
    'axes.backends.AxesStandaloneBackend',  # Axes first for rate limiting
    'django.contrib.auth.backends.ModelBackend',
]

# Frontend dist is copied to staticfiles/ during CI deployment
FRONTEND_DIST_DIR = Path(__file__).resolve().parent.parent / 'staticfiles'

# Override TEMPLATES to use the production frontend path
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [FRONTEND_DIST_DIR],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

if 'whitenoise.runserver_nostatic' not in INSTALLED_APPS:
    INSTALLED_APPS.insert(0, 'whitenoise.runserver_nostatic')

if 'whitenoise.middleware.WhiteNoiseMiddleware' not in MIDDLEWARE:
    MIDDLEWARE.insert(2, 'whitenoise.middleware.WhiteNoiseMiddleware')

STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

connection_string = os.environ.get('AZURE_POSTGRESQL_CONNECTIONSTRING')

if connection_string:
    parameters = {}
    for item in shlex.split(connection_string):
        if '=' not in item:
            continue
        key, value = item.split('=', 1)
        parameters[key] = value

    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': parameters['dbname'],
            'USER': parameters['user'],
            'PASSWORD': parameters['password'],
            'HOST': parameters['host'],
            'PORT': parameters['port'],
            'ATOMIC_REQUESTS': True,
        }
    }

# ============================================================================
# AZURE STORAGE SETTINGS
# ============================================================================
DEFAULT_FILE_STORAGE = os.environ.get('DEFAULT_FILE_STORAGE', 'storages.backends.azure_storage.AzureStorage')
AZURE_CONTAINER = os.environ.get('AZURE_CONTAINER_NAME', 'nefrex-container')
AZURE_CONNECTION_STRING = os.environ.get('AZURE_STORAGE_CONNECTIONSTRING', '')
