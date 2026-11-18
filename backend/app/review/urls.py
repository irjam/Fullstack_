from django.urls import path
from .views import ReviewCreateView

urlpatterns = [
    path('item/<int:item_id>/reviews/', ReviewCreateView.as_view(), name='add-review'),
]
