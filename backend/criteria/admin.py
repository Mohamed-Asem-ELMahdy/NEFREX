from django.contrib import admin

# Register your models here.
from .models.criterion_model import Criterion
from .models.capability_model import Capability

admin.site.register(Criterion)  
admin.site.register(Capability)