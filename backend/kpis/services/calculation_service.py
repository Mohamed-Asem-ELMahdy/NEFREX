import ast
import operator
import statistics
from typing import Any

from django.core.exceptions import ValidationError
from django.shortcuts import get_object_or_404

from kpis.models.academic_term_model import AcademicTerm
from kpis.models.kpi_model import KPI
from kpis.models.observation_model import Observation


class KPICalculator:
    # Safe operators mapping
    OPERATORS = {
        ast.Add: operator.add,
        ast.Sub: operator.sub,
        ast.Mult: operator.mul,
        ast.Div: operator.truediv,
        ast.USub: operator.neg,  # Unary subtraction
        ast.UAdd: operator.pos,  # Unary addition
    }

    # Safe functions mapping
    FUNCTIONS = {
        'min': min,
        'max': max,
        'sum': sum,
        'mean': statistics.mean,
        'median': statistics.median,
    }

    def __init__(self, kpi_code: str, academic_term_name: str):
        self.kpi = get_object_or_404(KPI, code=kpi_code, is_active=True)
        self.academic_term = get_object_or_404(AcademicTerm, name=academic_term_name.lower())

    def calculate(self) -> float:
        """
        Calculates the KPI value based on its formula and observations.
        """
        if not self.kpi.formula:
            raise ValidationError(f"KPI '{self.kpi.code}' does not have a formula defined.")

        observations = self._get_observations()
        variable_values = {obs.name: obs.value for obs in observations}

        # Validate variables existence
        self._validate_variables(variable_values)

        # Evaluate formula
        try:
            result = self._evaluate_formula(self.kpi.formula, variable_values)
            return float(result)
        except ZeroDivisionError as zde:
            raise ValidationError(
                f"Division by zero in formula for KPI '{self.kpi.code}' "
                f"(academic term: '{self.academic_term.name}'). "
                f'Check observation values.'
            ) from zde
        except Exception as e:
            raise ValidationError(
                f"Error calculating formula for KPI '{self.kpi.code}' "
                f"(academic term: '{self.academic_term.name}'): {str(e)}"
            ) from e

    def _get_observations(self) -> list[Observation]:
        """
        Fetch all observations related to the KPI for the specific academic term.
        Uses select_related to avoid N+1 query on academic_term.
        """
        observations = list(
            self.kpi.observations.select_related('academic_term').filter(academic_term=self.academic_term)
        )

        if not observations:
            raise ValidationError(
                f"No observations found for KPI '{self.kpi.code}' "
                f"in academic term '{self.academic_term.name}'. "
                f'Please add observations before calculating KPI value.'
            )

        return observations

    def _validate_variables(self, variables: dict[str, Any]):
        """
        Parses the formula to find all required variables and checks if they exist in the provided variables.
        """
        required_vars = self._extract_variables_from_formula(self.kpi.formula)
        missing_vars = required_vars - set(variables.keys())

        if missing_vars:
            raise ValidationError(
                f"Missing required observations for KPI '{self.kpi.code}' "
                f"in academic term '{self.academic_term.name}': {', '.join(sorted(missing_vars))}. "
                f'Available observations: {", ".join(sorted(variables.keys())) if variables else "none"}.'
            )

    def _extract_variables_from_formula(self, formula: str) -> set[str]:
        """
        Uses AST to parse the formula and extract variable names.
        """
        try:
            tree = ast.parse(formula, mode='eval')
        except SyntaxError as e:
            raise ValidationError(f'Invalid formula syntax: {e}') from e

        variables = set()
        for node in ast.walk(tree):
            if isinstance(node, ast.Name):
                if node.id not in self.FUNCTIONS:
                    variables.add(node.id)
        return variables

    def _evaluate_formula(self, formula: str, variables: dict[str, Any]) -> Any:
        try:
            tree = ast.parse(formula, mode='eval')
        except SyntaxError as e:
            raise ValidationError(f'Invalid formula syntax: {e}') from e

        return self._eval_node(tree.body, variables)

    def _eval_node(self, node: ast.AST, variables: dict[str, Any]) -> Any:
        if isinstance(node, ast.Num):  # Python < 3.8
            return node.n
        elif isinstance(node, ast.Constant):  # Python >= 3.8
            return node.value
        elif isinstance(node, ast.Name):
            if node.id in variables:
                return variables[node.id]
            # It might be function name, will calculate later if called?
            # Actually for simple variables it must be in variables dict.
            # But if it is passed as func arg etc?
            # We treat Names as variables unless they are used in Call context as func name
            # But here we are just looking up value.
            raise ValidationError(f'Unknown variable: {node.id}')
        elif isinstance(node, ast.BinOp):
            op_type = type(node.op)
            if op_type not in self.OPERATORS:
                raise ValidationError(f'Unsupported operator: {op_type}')
            left = self._eval_node(node.left, variables)
            right = self._eval_node(node.right, variables)
            return self.OPERATORS[op_type](left, right)
        elif isinstance(node, ast.UnaryOp):
            op_type = type(node.op)
            if op_type not in self.OPERATORS:
                raise ValidationError(f'Unsupported operator: {op_type}')
            operand = self._eval_node(node.operand, variables)
            return self.OPERATORS[op_type](operand)
        elif isinstance(node, ast.Call):
            if isinstance(node.func, ast.Name) and node.func.id in self.FUNCTIONS:
                func_name = node.func.id
                args = [self._eval_node(arg, variables) for arg in node.args]

                # Statistical functions need special handling
                if func_name in ['mean', 'median']:
                    if not args:
                        raise ValidationError(f"Function '{func_name}' requires at least one argument")
                    # For single list argument: mean([a, b, c])
                    if len(args) == 1 and isinstance(args[0], list):
                        data = args[0]
                    # For multiple arguments: mean(a, b, c)
                    else:
                        data = args

                    if not data:
                        raise ValidationError(f"Function '{func_name}' cannot be called on empty data")

                    try:
                        return self.FUNCTIONS[func_name](data)
                    except statistics.StatisticsError as e:
                        raise ValidationError(f"Statistical error in '{func_name}': {str(e)}") from e
                else:
                    # For min, max, sum - pass arguments as-is
                    try:
                        return self.FUNCTIONS[func_name](args)
                    except (ValueError, TypeError) as e:
                        raise ValidationError(f"Error in function '{func_name}': {str(e)}") from e
            else:
                raise ValidationError(f'Unsupported function call: {getattr(node.func, "id", "unknown")}')
        else:
            raise ValidationError(f'Unsupported syntax: {type(node)}')


def calculate_kpi_value(kpi_code: str, academic_term_name: str) -> float:
    calculator = KPICalculator(kpi_code, academic_term_name)
    return calculator.calculate()
