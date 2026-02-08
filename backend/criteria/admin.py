from django.contrib import admin

from .models.capability_model import Capability

# Register your models here.
from .models.criterion_model import Criterion

admin.site.register(Criterion)
admin.site.register(Capability)
