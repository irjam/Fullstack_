from django.urls import reverse
from rest_framework.test import APITestCase

from user.models import User

from .models import Item


class ItemAPITests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.seller = User.objects.create_user(username='seller')
        cls.buyer = User.objects.create_user(username='buyer')
        cls.item = Item.objects.create(
            name='ThinkPad', description='Рабочий ноутбук', price=100, seller=cls.seller,
        )
        cls.inactive_item = Item.objects.create(
            name='ThinkPad X1', description='Снято с продажи', price=101,
            seller=cls.seller, is_active=False,
        )

    def test_catalog_search_and_details_are_public(self):
        url = reverse('item-list')
        response = self.client.get(url, {'search': 'thinkpad'})
        self.assertEqual(response.status_code, 200)
        self.assertEqual([item['id'] for item in response.data], [self.item.pk])
        self.assertEqual(self.client.get(url, {'search': 'Монитор'}).data, [])
        self.assertEqual(self.client.get(reverse('item-detail', args=[self.item.pk])).status_code, 200)
        self.assertEqual(
            self.client.get(reverse('item-detail', args=[self.inactive_item.pk])).status_code,
            404,
        )

    def test_seller_can_create_and_unpublish_own_item(self):
        list_url = reverse('my-items')
        detail_url = reverse('update-item', args=[self.item.pk])
        payload = {'name': 'Мышь', 'description': 'Беспроводная', 'price': '25.50'}
        self.assertEqual(self.client.post(list_url, payload, format='json').status_code, 401)

        self.client.force_authenticate(self.buyer)
        self.assertEqual(self.client.get(list_url).data, [])
        self.assertEqual(
            self.client.patch(detail_url, {'is_active': False}, format='json').status_code,
            404,
        )

        self.client.force_authenticate(self.seller)
        invalid = self.client.post(list_url, {**payload, 'price': '-0.01'}, format='json')
        self.assertEqual(invalid.status_code, 400)
        self.assertIn('price', invalid.data)
        response = self.client.post(list_url, payload, format='json')
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data['seller'], self.seller.pk)

        self.assertEqual(
            self.client.patch(detail_url, {'is_active': False}, format='json').status_code,
            200,
        )
        self.assertEqual(self.client.get(reverse('item-detail', args=[self.item.pk])).status_code, 404)
