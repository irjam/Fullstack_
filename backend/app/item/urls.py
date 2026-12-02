from django.urls import path

from .views import ItemCreateView, ItemDetailView, ItemListView, ItemUpdateView

urlpatterns = [
    path('', ItemListView.as_view(), name='item-list'),
    path('<int:pk>/', ItemDetailView.as_view(), name='item-detail'),
    path('my-items/', ItemCreateView.as_view(), name='my-items'),
    path('my-items/<int:pk>/', ItemUpdateView.as_view(), name='update-item'),
]
