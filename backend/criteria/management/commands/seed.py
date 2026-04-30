import json
import os.path
import random

from django.core.management import BaseCommand
from django.db import transaction
from kpis.models import KPI, AcademicTerm, MeasurementUnit, Observation, Target
from kpis.selectors.academic_term_selectors import academic_term_list

# Importing models
from criteria.models import Capability, Criterion


def get_kpi_by_code(code):
    return KPI.objects.get(code=code).id


def get_criterion_by_code(code):
    return Criterion.objects.get(code=code).id


class Command(BaseCommand):
    def add_arguments(self, parser):
        parser.add_argument('file_path', type=str)

    def get_handler(self, entity_type):
        handlers = {
            'academic_term': {'model': AcademicTerm, 'handler': self.insert},
            'kpi': {'model': KPI, 'handler': self.insert_kpi},
            'criterion': {'model': Criterion, 'handler': self.insert},
            'capability': {'model': Capability, 'handler': self.insert_capability},
            'measurement_unit': {'model': MeasurementUnit, 'handler': self.insert},
            'observation': {'model': Observation, 'handler': self.insert_observation},
        }

        return handlers.get(entity_type)

    def get_measurement_from_kpi(self, **kwargs):
        if kwargs['name']:
            return MeasurementUnit.objects.get(name=kwargs['name'])
        elif kwargs['id']:
            return MeasurementUnit.objects.get(id=kwargs['id'])
        else:
            self.stdout.write(self.style.ERROR(f'No measurement for {kwargs["name"]}'))
            return None

    @transaction.atomic
    def insert_kpi(self, **kwargs):
        data = kwargs['data']
        objects = []
        for item in data:
            measurement_unit = self.get_measurement_from_kpi(name=item['measurement_unit_name'])
            tmp_item = item.copy()
            tmp_item.pop('measurement_unit_name')
            tmp_item.pop('target')
            tmp_item['measurement_unit_id'] = measurement_unit.id
            if measurement_unit:
                objects.append(KPI(**tmp_item))
            else:
                self.stdout.write(self.style.ERROR(f'No measurement for {item["name"]}'))
        KPI.objects.bulk_create(objects, ignore_conflicts=True)
        # Creating targets
        targets = []
        for item in data:
            target = item['target']
            kpi_id = get_kpi_by_code(item['code'])
            if kpi_id:
                target['kpi_id'] = kpi_id
                targets.append(Target(**target))
        Target.objects.bulk_create(targets, ignore_conflicts=True)
        # self.link_kpi_observation()

    def insert_capability(self, **kwargs):
        data = kwargs['data']
        objects = []
        for item in data:
            tmp_item = item.copy()
            criterion_id = get_criterion_by_code(item['criterion_code'])
            tmp_item.pop('criterion_code')
            if criterion_id:
                tmp_item['criterion_id'] = criterion_id
                objects.append(Capability(**tmp_item))
        Capability.objects.bulk_create(objects, ignore_conflicts=True)

    def insert_observation(self, **kwargs):
        objects_observation = []
        data = kwargs['data']
        for item in data:
            for term in academic_term_list():
                tmp_item = item.copy()
                tmp_item['academic_term'] = term
                value = random.randint(1, 10000)
                tmp_item['value'] = value
                observation = Observation(**tmp_item)
                objects_observation.append(observation)
        Observation.objects.bulk_create(objects_observation, ignore_conflicts=True)
        # this will be removed once we remove the observation_kpi join table
        # self.link_kpi_observation()

    def link_kpi_observation(self):
        observation_kpi = list(KPI.objects.all())
        for observation in Observation.objects.all():
            observation.kpis.add(*observation_kpi)

    def insert(self, **kwargs):
        model = kwargs['model']
        data = kwargs['data']
        objects = [model(**item) for item in data]
        model.objects.bulk_create(objects, ignore_conflicts=True)

    def insert_data(self, entity, file_path):
        handler_obj = self.get_handler(entity)
        entity_type = handler_obj['model']
        with open(file_path, encoding='UTF-8') as f:
            data = json.load(f)
            try:
                handler_obj['handler'](data=data, model=entity_type)
                self.stdout.write(self.style.SUCCESS(f'Successfully created {entity_type.__name__} database'))
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'Failed to create {entity_type.__name__} database'))
                self.stdout.write(self.style.ERROR(f'Error: {e}'))

    def handle(self, *args, **options):
        file_path = options['file_path']
        order = ['measurement_unit', 'academic_term', 'observation', 'criterion', 'capability', 'kpi']

        self.stdout.write('Starting Database seeding... \n')
        if os.path.isfile(file_path):
            file_name = os.path.basename(file_path)
            entity = None
            for pref in order:
                if file_name.startswith(pref):
                    entity = pref
                    break
            if entity:
                self.insert_data(entity, file_path)
                self.stdout.write(self.style.SUCCESS(f'Successfully created {entity} database'))
            else:
                self.stdout.write(self.style.ERROR(f'Failed to create {entity} database'))

        elif os.path.isdir(file_path):
            all_files = os.listdir(file_path)
            for pref in order:
                matched_files = [file for file in all_files if file.startswith(pref) and file.endswith('.json')]
                matched_files.sort()
                for file in matched_files:
                    full_path = os.path.join(file_path, file)
                    self.insert_data(pref, full_path)
