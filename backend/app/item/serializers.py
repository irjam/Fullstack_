from rest_framework import serializers
from .models import Item

class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = [
            'id', 'name', 'description', 'price',
            'seller', 'created_at', 'updated_at',
            'is_active', 'image'
        ]
        read_only_fields = ['seller', 'created_at', 'updated_at']
