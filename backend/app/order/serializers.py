from django.utils import timezone
from rest_framework import serializers

from .models import Order


class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['id', 'buyer', 'items', 'status', 'created_at', 'updated_at']
        read_only_fields = ['buyer', 'status', 'created_at', 'updated_at']
        extra_kwargs = {'items': {'allow_empty': False}}

    def validate_items(self, items):
        buyer = self.context['request'].user
        if any(not item.is_active for item in items):
            raise serializers.ValidationError('Заказать можно только активные товары.')
        if any(item.seller_id == buyer.pk for item in items):
            raise serializers.ValidationError('Нельзя заказать собственный товар.')
        return items


class OrderStatusSerializer(OrderSerializer):
    status = serializers.ChoiceField(choices=Order.STATUS_CHOICES)

    class Meta(OrderSerializer.Meta):
        read_only_fields = ['buyer', 'items', 'created_at', 'updated_at']
        extra_kwargs = {}

    def update(self, instance, validated_data):
        new_status = validated_data.get('status', instance.status)
        if new_status == instance.status:
            return instance

        updated_at = timezone.now()
        updated = Order.objects.filter(pk=instance.pk, status='pending').update(
            status=new_status,
            updated_at=updated_at,
        )
        if not updated:
            raise serializers.ValidationError({
                'status': 'Изменить статус можно только у ожидающего заказа.',
            })

        instance.status = new_status
        instance.updated_at = updated_at
        return instance
