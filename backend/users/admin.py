from django.contrib import admin

from users.models.custom_user_model import CustomUser

admin.site.register(CustomUser)
