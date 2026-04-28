import uuid

from users.models import CustomUser


def get_user_by_email(email: str):
    return CustomUser.objects.filter(email=email).first()


def get_user_by_username(username: str):
    return CustomUser.objects.filter(username=username).first()


def get_user_by_id(user_id: uuid.UUID):
    return CustomUser.objects.filter(id=user_id).first()


def get_all_users():
    return CustomUser.objects.all()
