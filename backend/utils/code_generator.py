import random
from django.db import models, transaction


class Generator:

    @staticmethod
    @transaction.atomic
    def generate_code(prefix: str, entity: models.Model) -> str:

        while True:
            random_number = random.randint(1, 10000)
            code = f"{prefix}-{random_number}"
            if not entity.objects.filter(code=code).exists():
                return code





  
    