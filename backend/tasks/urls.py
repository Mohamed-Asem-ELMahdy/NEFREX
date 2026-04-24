from django.urls import path

from tasks.views import TaskDetailView, TasksView

urlpatterns = [
    # path('/me', LoggedInUserView.as_view(), name='logged-in-user'),
    path('', TasksView.as_view(), name='tasks'),
    path('<uuid:pk>/', TaskDetailView.as_view(), name='task-detail'),
]
