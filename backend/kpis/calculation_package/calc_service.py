from kpis.calculation_package.formula_evaluator import evaluate_formula
from kpis.calculation_package.observation_selectors import get_grouped_observations
from kpis.calculation_package.variable_extractor import extract_variables


def calculate_kpi(formula: str, academic_term_id: str | None = None):

    variables = extract_variables(formula)

    grouped_data, academic_term_names = get_grouped_observations(variables, academic_term_id=academic_term_id)

    results = []

    for term_id, term_variables in grouped_data.items():
        term_name = academic_term_names[term_id]

        # Check if all required variables are present for this term
        if not variables.issubset(term_variables.keys()):
            results.append(
                {
                    'academic_term_id': term_id,
                    'value': None,
                    'missing_variables': list(variables - term_variables.keys()),
                }
            )

            continue

        value = evaluate_formula(formula, term_variables)

        results.append({'academic_term_id': term_id, 'academic_term': term_name, 'value': value})

    return results
