from collections import defaultdict

from kpis.models.observation_model import Observation
from rest_framework.exceptions import ValidationError


def get_grouped_observations(variables: set[str], academic_term_id: str | None = None):

    query = Observation.objects.filter(variable__in=variables)
    if academic_term_id:
        query = query.filter(academic_term_id=academic_term_id)

    observations = query.values('variable', 'value', 'academic_term_id', 'academic_term__name')

    term_observation_values = defaultdict(dict)
    academic_term_names = defaultdict(dict)

    for obs in observations:
        value = obs['value']
        if value <= 0:
            raise ValidationError(f'{obs["variable"]} must be greater than 0')
        term_id = obs['academic_term_id']
        variable = obs['variable']

        term_observation_values[term_id][variable] = value
        if term_id not in academic_term_names:
            academic_term_names[term_id] = obs['academic_term__name']

    return term_observation_values, academic_term_names
