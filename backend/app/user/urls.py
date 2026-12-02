from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token

from .views import UserDeleteView, UserLogoutView, UserProfileView, UserRegistrationView

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='register'),
    path('login/', obtain_auth_token, name='login'),
    path('logout/', UserLogoutView.as_view(), name='logout'),
    path('me/', UserProfileView.as_view(), name='user-profile'),
    path('delete/', UserDeleteView.as_view(), name='delete-user'),
]
