import uuid

from django.db import models


class Target(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    kpi = models.OneToOneField('kpis.KPI', on_delete=models.CASCADE, related_name='target', null=True)

    target_value = models.FloatField(default=0.0)
    tolerance_low = models.FloatField(default=0.0)
    tolerance_high = models.FloatField(default=0.0)

    class Meta:
        db_table = 'target'

    def __str__(self):
        return f'Target for {self.kpi.name_english}' if self.kpi else 'Unlinked Target'
