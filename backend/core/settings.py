import os
from datetime import timedelta
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIST_DIR = BASE_DIR.parent / 'front' / 'dist'

######################################
# SECURITY WARNING: keep the secret key used in production secret!
######################################
SECRET_KEY = 'django-insecure-bct+fn-n*29_a(hlg^)e6p)s2y-eyesxgch_#11fj$3afndahu'
# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True
#############################


#############################
# Application definition
#############################
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'drf_spectacular',
    'corsheaders',
    'criteria',
    'kpis',
    'organization',
    'users',
    'tasks',
    'tracing',
    'attachments',
    'rest_framework_simplejwt',
    'rest_framework_simplejwt.token_blacklist',
    'django_cleanup.apps.CleanupConfig',
    'storages',
]
#############################

#############################
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]
#############################

CORS_ORIGIN_ALLOW_ALL = True
AUTH_USER_MODEL = 'users.CustomUser'
ROOT_URLCONF = 'core.urls'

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

WSGI_APPLICATION = 'core.wsgi.application'


# Database
# https://docs.djangoproject.com/en/5.2/ref/settings/#databases

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('POSTGRES_DB'),
        'USER': os.getenv('POSTGRES_USER'),
        'PASSWORD': os.getenv('POSTGRES_PASSWORD'),
        'HOST': os.getenv('POSTGRES_HOST', 'localhost'),
        'PORT': os.getenv('POSTGRES_PORT', '5432'),
        'ATOMIC_REQUESTS': True,
    }
}

# Password validation
# https://docs.djangoproject.com/en/5.2/ref/settings/#auth-password-validators

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


# Internationalization
# https://docs.djangoproject.com/en/5.2/topics/i18n/

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'UTC'

USE_I18N = True

USE_TZ = True


# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/5.2/howto/static-files/

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files
MEDIA_URL = 'media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
# Default primary key field type
# https://docs.djangoproject.com/en/5.2/ref/settings/#default-auto-field

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
REST_FRAMEWORK = {
    'DEFAULT_SCHEMA_CLASS': 'drf_spectacular.openapi.AutoSchema',
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PARSER_CLASSES': [
        'rest_framework.parsers.JSONParser',
        'rest_framework.parsers.MultiPartParser',
        'rest_framework.parsers.FormParser',
    ],
}

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=int(os.getenv('ACCESS_TOKEN_LIFETIME', 5))),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=1),
    'UPDATE_LAST_LOGIN': True,
    'ALGORITHM': 'HS256',  # default BTW
    'SIGNING_KEY': SECRET_KEY,
    'TOKEN_OBTAIN_SERIALIZER': 'users.serializers.custom_token_serializer.CustomTokenSerializer',
}

SPECTACULAR_SETTINGS = {
    'TITLE': 'NEFREX API Documentaion',
    'DESCRIPTION': 'API documentation for Graduation Project',
    'VERSION': '0.0.1',
    'SERVE_INCLUDE_SCHEMA': False,
}


# ==============================================================================
# ALLOWED HOSTS
# ==============================================================================
ALLOWED_HOSTS = ['*']


# =============================================================================
# LOGGING CONFIGURATION
# =============================================================================

# Import logging utilities
from core.logging_config import setup_logging_directories  # noqa: E402

# Setup log directories and get file paths
LOG_PATHS = setup_logging_directories(BASE_DIR)

LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    # -------------------------------------------------------------------------
    # FORMATTERS - Define how log messages are formatted
    # -------------------------------------------------------------------------
    'formatters': {
        'simple': {
            'format': '[{levelname}] {message}',
            'style': '{',
        },
        # Compact format - good for scanning logs quickly
        'compact': {
            'format': '[{asctime}] {levelname:8s} | {name:25s} | {funcName:20s} | {message}',
            'style': '{',
            'datefmt': '%H:%M:%S',
        },
        # Verbose format - detailed information
        'verbose': {
            'format': '[{levelname}] {asctime} | {name} | {module}.{funcName}:{lineno} | {message}',
            'style': '{',
            'datefmt': '%Y-%m-%d %H:%M:%S',
        },
        # JSON format for structured logging
        'json': {
            'format': (
                '{{"timestamp": "{asctime}", '
                '"level": "{levelname}", '
                '"logger": "{name}", '
                '"module": "{module}", '
                '"function": "{funcName}", '
                '"line": {lineno}, '
                '"message": "{message}"}}'
            ),
            'style': '{',
            'datefmt': '%Y-%m-%dT%H:%M:%S',
        },
        # Error format - maximum detail for errors
        'error_detail': {
            'format': (
                '{{ "time": "{asctime}", "level": "{levelname}", "logger": "{name}", '
                '"module": "{module}", "function": "{funcName}", "line": {lineno}, '
                '"message": "{message}" }}'
            ),
            'style': '{',
            'datefmt': '%Y-%m-%d %H:%M:%S',
        },
    },
    # ... (rest of your filters remain the same)
    'filters': {
        'require_debug_false': {
            '()': 'django.utils.log.RequireDebugFalse',
        },
        'require_debug_true': {
            '()': 'django.utils.log.RequireDebugTrue',
        },
    },
    # -------------------------------------------------------------------------
    # HANDLERS - Define where logs are sent
    # -------------------------------------------------------------------------
    'handlers': {
        # Console handler - displays in terminal (INFO and above)
        'console': {
            'level': 'INFO',
            'class': 'logging.StreamHandler',
            'formatter': 'simple',  # Compact format for terminal readability
        },
        # Debug file - captures EVERYTHING (all levels)
        'file_debug': {
            'level': 'DEBUG',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['debug'],
            'maxBytes': 1024 * 1024 * 10,  # 10MB per file
            'backupCount': 5,  # Keep 5 backup files
            'formatter': 'verbose',
        },
        # Info file - INFO level and above (INFO, WARNING, ERROR, CRITICAL)
        'file_info': {
            'level': 'INFO',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['info'],
            'maxBytes': 1024 * 1024 * 10,
            'backupCount': 5,
            'formatter': 'compact',  # Easy to read
        },
        # Warning file - WARNING level and above (WARNING, ERROR, CRITICAL)
        'file_warning': {
            'level': 'WARNING',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['warning'],
            'maxBytes': 1024 * 1024 * 10,
            'backupCount': 5,
            'formatter': 'verbose',  # More detail for warnings
        },
        # Error file - ERROR level and above (ERROR, CRITICAL)
        'file_error': {
            'level': 'ERROR',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['error'],
            'maxBytes': 1024 * 1024 * 10,
            'backupCount': 5,
            'formatter': 'error_detail',  # Maximum detail for errors
        },
        # Database queries - SQL statements
        'file_database': {
            'level': 'DEBUG',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['database'],
            'maxBytes': 1024 * 1024 * 10,
            'backupCount': 3,
            'formatter': 'compact',  # Queries can be long, compact is better
        },
        # Application logs - your custom app logs (kpis, criteria)
        'file_application': {
            'level': 'DEBUG',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': LOG_PATHS['application'],
            'maxBytes': 1024 * 1024 * 10,
            'backupCount': 5,
            'formatter': 'verbose',  # Full context for debugging
        },
    },
    'loggers': {
        'django': {
            'handlers': ['console', 'file_debug', 'file_info', 'file_warning', 'file_error'],
            'level': 'INFO',
            'propagate': False,
        },
        'django.request': {
            'handlers': ['console', 'file_error'],
            'level': 'ERROR',
            'propagate': False,
        },
        'django.server': {
            'handlers': ['console', 'file_info', 'file_warning', 'file_error'],
            'level': 'INFO',
            'propagate': False,
        },
        'django.db.backends': {
            'handlers': ['file_database'],
            'level': 'DEBUG' if DEBUG else 'INFO',
            'propagate': False,
        },
        'kpis': {
            'handlers': ['console', 'file_debug', 'file_info', 'file_warning', 'file_error', 'file_application'],
            'level': 'DEBUG',
            'propagate': False,
        },
        'criteria': {
            'handlers': ['console', 'file_debug', 'file_info', 'file_warning', 'file_error', 'file_application'],
            'level': 'DEBUG',
            'propagate': False,
        },
        '': {
            'handlers': ['console', 'file_debug', 'file_info', 'file_warning', 'file_error'],
            'level': 'DEBUG',
        },
    },
}

# Tasks Settings
TASKS_PUBLISHER = 'tasks.publishers.in_memory_publisher.publisher'


TRACE_REPOSITORY = 'tracing.repositories.database.DBTraceRepository'

# Storage Settings
# Set these environment variables in the .env file with your Azure Storage account credentials
DEFAULT_FILE_STORAGE = os.getenv('DEFAULT_FILE_STORAGE', 'django.core.files.storage.FileSystemStorage')
AZURE_CONTAINER = os.getenv('AZURE_CONTAINER_NAME', 'nefrex-container')
STORAGES = {
    'default': {'BACKEND': DEFAULT_FILE_STORAGE},
    'staticfiles': {
        'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage',
    },
}
AZURE_CONNECTION_STRING = os.getenv('AZURE_STORAGE_CONNECTIONSTRING', '')
