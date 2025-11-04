from django.urls import path
from .views import AppSettingListView

urlpatterns = [
    path('app-settings/', AppSettingListView.as_view(), name='appsetting'),
]
