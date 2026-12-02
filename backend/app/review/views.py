from django.shortcuts import get_object_or_404
from rest_framework.generics import ListCreateAPIView
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from item.models import Item

from .models import Review
from .serializers import ReviewSerializer


class ReviewCreateView(ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_item(self):
        return get_object_or_404(Item, pk=self.kwargs['item_id'], is_active=True)

    def get_queryset(self):
        return Review.objects.filter(item=self.get_item()).order_by('-created_at', '-pk')

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user, item=self.get_item())
