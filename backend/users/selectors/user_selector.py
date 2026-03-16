from users.models import CustomUser


def get_user_by_email(email: str):
    return CustomUser.objects.filter(email=email).first()


def get_user_by_username(username: str):
    return CustomUser.objects.filter(username=username).first()
