from collections.abc import Iterable

from django.db import transaction

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.kpi_model import KPI
from kpis.models.observation_model import Observation


@transaction.atomic
def create_observation(
    *,
    name: str,
    value: float,
    description: str | None = None,
    kpis: Iterable[KPI] | None = None,
    academic_term: AcademicTerm,
) -> Observation:
    """Create a new observation"""
    kpis = kpis or []

    observation = Observation.objects.create(
        name=name, value=value, description=description, academic_term=academic_term
    )

    if kpis:
        observation.kpis.set(kpis)

    return observation


@transaction.atomic
def update_observation(*, observation: Observation, kpis: Iterable[KPI] | None = None, **data) -> Observation:
    """Update an existing observation"""

    for field, value in data.items():
        setattr(observation, field, value)

    observation.save()

    if kpis is not None:
        observation.kpis.set(kpis)

    return observation


def delete_observation(*, observation: Observation) -> None:
    """Delete an observation"""
    observation.delete()
