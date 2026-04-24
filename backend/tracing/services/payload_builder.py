def get_user_name(user):
    return user.username if user else 'System'


def get_user_id(user):
    return str(getattr(user, 'id', user.pk) if user else 'None')


def get_instance_id(instance):
    return str(getattr(instance, 'id', instance.pk))


def get_new_object_payload(instance, user=None) -> dict:
    user_id = get_user_id(user)
    user_name = get_user_name(user)
    model_name = instance.__class__.__name__
    instance_id = get_instance_id(instance)
    message = f'{user_name} created new {model_name}: {instance_id}\n'
    return {
        'action': 'created',
        'actor': {'id': user_id, 'name': user_name},
        'message': message,
        'target': {'model': model_name, 'id': instance_id},
    }


def get_updated_object_payload(instance, changes: dict, user=None) -> dict:
    user_id = get_user_id(user)
    user_name = get_user_name(user)
    model_name = instance.__class__.__name__
    instance_id = get_instance_id(instance)
    message = f'{user_name} updated {model_name}: {instance_id}\n'
    return {
        'action': 'updated',
        'actor': {'id': user_id, 'name': user_name},
        'target': {'model': model_name, 'id': instance_id},
        'changes': changes,
        'message': message,
    }


def get_deleted_object_payload(instance, user=None) -> dict:
    user_id = get_user_id(user)
    user_name = get_user_name(user)
    model_name = instance.__class__.__name__
    instance_id = get_instance_id(instance)
    message = f'{user_name} deleted {model_name}: {instance_id}\n'
    snapshot = {field.name: str(field.value_from_object(instance)) for field in instance._meta.fields}
    return {
        'action': 'deleted',
        'actor': {'id': user_id, 'name': user_name},
        'target': {'model': model_name, 'id': instance_id, 'snapshot': snapshot},
        'message': message,
    }
