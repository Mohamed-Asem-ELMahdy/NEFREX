from django.contrib import admin

from kpis.models.kpi_model import KPI
from kpis.models.measurement_unit_model import MeasurementUnit
from kpis.models.observation_model import Observation
from kpis.models.target_model import Target

from .models.academic_term_model import AcademicTerm


class TargetInline(admin.StackedInline):
    model = Target
    can_delete = False
    extra = 0


@admin.register(KPI)
class KPIAdmin(admin.ModelAdmin):
    inlines = [TargetInline]


admin.site.register(AcademicTerm)
admin.site.register(MeasurementUnit)
admin.site.register(Observation)
