from django.urls import path
from .views import ItemCreateView, ItemUpdateView

urlpatterns = [
    path('my-items/', ItemCreateView.as_view(), name='my-items'),
    path('my-items/<int:pk>/', ItemUpdateView.as_view(), name='update-item'),
]
