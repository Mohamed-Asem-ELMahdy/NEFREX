from django.db import transaction
from kpis.models.kpi_model import KPI
from kpis.models.observation_model import Observation


@transaction.atomic
def create_observation(*, data: dict) -> Observation:
    observation = Observation.objects.create(**data)
    return observation


@transaction.atomic
def update_observation(*, observation: Observation, data: dict) -> Observation:
    for field, value in data.items():
        setattr(observation, field, value)

    observation.save()
    return observation


@transaction.atomic
def add_kpis_to_observation(*, observation: Observation, kpis: list[KPI]) -> Observation:
    observation.kpis.add(*kpis)
    return observation


@transaction.atomic
def remove_kpis_from_observation(*, observation: Observation, kpis: list[KPI]) -> Observation:
    observation.kpis.remove(*kpis)
    return observation


def delete_observation(*, observation: Observation) -> None:
    observation.delete()
