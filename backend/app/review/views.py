from rest_framework.generics import ListCreateAPIView
from rest_framework.permissions import IsAuthenticated
from .models import Review
from .serializers import ReviewSerializer

class ReviewCreateView(ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Review.objects.filter(item=self.kwargs['item_id'])

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user, item_id=self.kwargs['item_id'])
