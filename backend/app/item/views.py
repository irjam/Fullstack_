from rest_framework.filters import SearchFilter
from rest_framework.generics import (
    ListAPIView,
    ListCreateAPIView,
    RetrieveAPIView,
    RetrieveUpdateAPIView,
)
from rest_framework.permissions import IsAuthenticated

from .models import Item
from .serializers import ItemSerializer


class ItemListView(ListAPIView):
    queryset = Item.objects.filter(is_active=True).order_by('-created_at', '-pk')
    serializer_class = ItemSerializer
    filter_backends = [SearchFilter]
    search_fields = ['name', 'description']


class ItemDetailView(RetrieveAPIView):
    queryset = Item.objects.filter(is_active=True)
    serializer_class = ItemSerializer


class ItemCreateView(ListCreateAPIView):
    serializer_class = ItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Item.objects.filter(seller=self.request.user).order_by('-created_at', '-pk')

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


class ItemUpdateView(RetrieveUpdateAPIView):
    serializer_class = ItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Item.objects.filter(seller=self.request.user)
