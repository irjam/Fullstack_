from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'item', 'buyer', 'rating', 'comment', 'created_at']
        read_only_fields = ['item', 'buyer', 'created_at']
