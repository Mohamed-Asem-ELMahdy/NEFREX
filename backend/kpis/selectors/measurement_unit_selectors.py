from kpis.models import MeasurementUnit


def measurement_unit_list():
    return MeasurementUnit.objects.all()
