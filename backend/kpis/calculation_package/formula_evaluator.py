import ast
import operator
import statistics

from django.core.exceptions import ValidationError

OPERATORS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.USub: operator.neg,
    ast.UAdd: operator.pos,
}

FUNCTIONS = {
    'min': min,
    'max': max,
    'sum': sum,
    'mean': statistics.mean,
    'avg': statistics.mean,
    'median': statistics.median,
}


def evaluate_formula(formula: str, variables: dict):

    tree = ast.parse(formula, mode='eval')

    return _eval_node(tree.body, variables)


def _eval_node(node, variables):

    if isinstance(node, ast.Constant):
        return node.value

    if isinstance(node, ast.Name):
        if node.id not in variables:
            raise ValidationError(f'Missing variable: {node.id}')

        return variables[node.id]

    if isinstance(node, ast.BinOp):
        left = _eval_node(node.left, variables)
        right = _eval_node(node.right, variables)

        op = OPERATORS.get(type(node.op))

        if not op:
            raise ValidationError('Unsupported operator')

        return op(left, right)

    if isinstance(node, ast.UnaryOp):
        operand = _eval_node(node.operand, variables)
        op = OPERATORS.get(type(node.op))

        if not op:
            raise ValidationError('Unsupported operator')

        return op(operand)

    if isinstance(node, ast.Call):
        func = node.func.id

        if func not in FUNCTIONS:
            raise ValidationError(f'Unsupported function: {func}')

        args = [_eval_node(arg, variables) for arg in node.args]

        return FUNCTIONS[func](args)

    raise ValidationError('Unsupported syntax')
