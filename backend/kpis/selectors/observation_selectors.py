from kpis.models.observation_model import Observation


def get_all_observations():

    return Observation.objects.select_related('academic_term').prefetch_related('kpis').all()


def get_observation_kpis(observation_id: str):

    return (
        Observation.objects.filter(id=observation_id).prefetch_related('kpis').first().kpis.all()
        if Observation.objects.filter(id=observation_id).exists()
        else []
    )


def get_observation_academic_term(observation_id: str):

    obs = Observation.objects.select_related('academic_term').filter(id=observation_id).first()
    return obs.academic_term if obs else None


def get_observation_by_id(observation_id) -> Observation | None:

    return (
        Observation.objects.select_related('academic_term').prefetch_related('kpis').filter(id=observation_id).first()
    )


def get_observation_by_name_and_term(name: str, academic_term_id: str) -> Observation | None:

    return (
        Observation.objects.select_related('academic_term')
        .prefetch_related('kpis')
        .filter(name=name, academic_term_id=academic_term_id)
        .first()
    )
