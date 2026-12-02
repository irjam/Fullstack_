from django.urls import reverse
from rest_framework.test import APITestCase

from item.models import Item
from user.models import User

from .models import Review


class ReviewAPITests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        seller = User.objects.create_user(username='seller')
        cls.buyer = User.objects.create_user(username='buyer')
        cls.item = Item.objects.create(
            name='Фотоаппарат', description='Рабочий', price=200, seller=seller,
        )

    def test_authenticated_user_can_leave_a_public_review(self):
        url = reverse('add-review', args=[self.item.pk])
        payload = {'rating': 5, 'comment': 'Всё отлично'}
        self.assertEqual(self.client.post(url, payload, format='json').status_code, 401)
        self.client.force_authenticate(self.buyer)
        created = self.client.post(url, payload, format='json')
        self.assertEqual(created.status_code, 201)
        self.assertEqual(created.data['buyer'], self.buyer.pk)
        self.assertEqual(created.data['item'], self.item.pk)

        self.client.force_authenticate(None)
        response = self.client.get(url)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data[0]['rating'], 5)

    def test_invalid_ratings_and_missing_items(self):
        self.client.force_authenticate(self.buyer)
        url = reverse('add-review', args=[self.item.pk])
        for rating in (0, 6):
            with self.subTest(rating=rating):
                response = self.client.post(url, {'rating': rating}, format='json')
                self.assertEqual(response.status_code, 400)
                self.assertIn('rating', response.data)

        missing_url = reverse('add-review', args=[self.item.pk + 1])
        self.assertEqual(self.client.get(missing_url).status_code, 404)
        self.assertEqual(self.client.post(missing_url, {'rating': 5}, format='json').status_code, 404)
        self.assertFalse(Review.objects.exists())
