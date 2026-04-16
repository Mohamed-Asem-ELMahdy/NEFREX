import ast

from rest_framework.exceptions import ValidationError

functions = {'max', 'min', 'sum', 'avg', 'mean', 'median', 'mode'}


def extract_variables(expression):

    try:
        tree = ast.parse(expression)
    except SyntaxError as err:
        raise ValidationError(f'Invalid formula syntax: {err}') from err

    variables = set()

    for node in ast.walk(tree):
        if isinstance(node, ast.Name):
            if node.id not in functions:
                variables.add(node.id)
    return variables
