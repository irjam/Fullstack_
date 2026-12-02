from django.urls import reverse
from rest_framework.test import APITestCase

from item.models import Item
from user.models import User

from .models import Order


class OrderAPITests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.buyer = User.objects.create_user(username='buyer')
        cls.seller = User.objects.create_user(username='seller')
        cls.item = Item.objects.create(
            name='Клавиатура', description='Механическая', price=40, seller=cls.seller,
        )

    def test_buyer_can_create_and_list_own_orders(self):
        url = reverse('order-list-create')
        self.assertEqual(self.client.get(url).status_code, 401)
        self.client.force_authenticate(self.buyer)
        payload = {'items': [self.item.pk], 'buyer': self.seller.pk, 'status': 'completed'}
        created = self.client.post(url, payload, format='json')
        self.assertEqual(created.status_code, 201)
        self.assertEqual(created.data['buyer'], self.buyer.pk)
        self.assertEqual(created.data['status'], 'pending')
        self.assertEqual(created.data['items'], [self.item.pk])

        self.client.force_authenticate(self.seller)
        self.assertEqual(self.client.get(url).data, [])
        self.assertEqual(
            self.client.get(reverse('order-status-update', args=[created.data['id']])).status_code,
            404,
        )

    def test_empty_inactive_and_own_items_are_rejected(self):
        inactive = Item.objects.create(
            name='Мышь', description='Снято с продажи', price=15, seller=self.seller,
            is_active=False,
        )
        own = Item.objects.create(
            name='Наушники', description='Проводные', price=30, seller=self.buyer,
        )
        self.client.force_authenticate(self.buyer)
        for item_ids in ([], [inactive.pk], [own.pk]):
            with self.subTest(items=item_ids):
                response = self.client.post(
                    reverse('order-list-create'), {'items': item_ids}, format='json',
                )
                self.assertEqual(response.status_code, 400)
                self.assertIn('items', response.data)
        self.assertFalse(Order.objects.exists())

    def test_only_buyer_can_update_pending_order_status(self):
        order = Order.objects.create(buyer=self.buyer)
        order.items.add(self.item)
        url = reverse('order-status-update', args=[order.pk])
        self.client.force_authenticate(self.seller)
        self.assertEqual(self.client.patch(url, {'status': 'completed'}, format='json').status_code, 404)

        self.client.force_authenticate(self.buyer)
        response = self.client.patch(url, {'status': 'completed', 'items': []}, format='json')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['status'], 'completed')
        self.assertEqual(response.data['items'], [self.item.pk])
        self.assertEqual(self.client.patch(url, {'status': 'cancelled'}, format='json').status_code, 400)
        self.assertEqual(self.client.patch(url, {'status': 'completed'}, format='json').status_code, 200)
        order.refresh_from_db()
        self.assertEqual(order.status, 'completed')
