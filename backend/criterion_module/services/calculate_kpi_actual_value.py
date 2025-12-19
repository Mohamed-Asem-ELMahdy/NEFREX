import sympy as sp
from typing import Mapping, Union

Number = Union[int, float]

def calculate_kpi_actual_value(formula: str, variables: Mapping[str, Number]) -> float:
    """
    Safely calculate KPI value from a formula and a variables dict.
    """
    expr = sp.sympify(formula)

    formula_vars = {str(s) for s in expr.free_symbols}
    missing = formula_vars - set(variables.keys())
    if missing:
        raise ValueError(f"Missing values for variables: {', '.join(missing)}")

    subs_dict = {name: float(variables[name]) for name in formula_vars}

    # Substitute and evaluate
    substituted_expr = expr.subs(subs_dict)
    result = float(substituted_expr.evalf())

    return result
