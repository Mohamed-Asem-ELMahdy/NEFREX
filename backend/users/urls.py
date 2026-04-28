from django.urls import path
from rest_framework_simplejwt.views import TokenBlacklistView, TokenObtainPairView, TokenRefreshView

from users.views.register_view import RegisterAPI
from users.views.user_details_view import UserDetailsView, UsersListView

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', TokenBlacklistView.as_view(), name='token_blacklist'),
    path('getuser/<uuid:id>', UserDetailsView.as_view(), name='get_user'),
    path('users/', UsersListView.as_view(), name='users'),
]
