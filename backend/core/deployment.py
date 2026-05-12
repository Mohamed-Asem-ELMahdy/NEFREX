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
