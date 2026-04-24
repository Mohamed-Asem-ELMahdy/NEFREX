from django.conf import settings
from django.utils.module_loading import import_string

# Dynamically inject the active repository from settings.
# This allows seamless swapping of the data layer (e.g., moving from PostgreSQL to any other method)
# without altering the business logic.
repo_path = getattr(settings, 'TRACE_REPOSITORY', 'tracing.repositories.db.DBTraceRepository')

RepositoryClass = import_string(repo_path)

trace_repository = RepositoryClass()
