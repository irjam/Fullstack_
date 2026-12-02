from django.urls import reverse
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import User


class UserAPITests(APITestCase):
    def test_registration_login_and_logout(self):
        credentials = {'username': 'buyer', 'password': 'BrightLantern-2847'}
        registered = self.client.post(
            reverse('register'), {**credentials, 'role': 'admin'}, format='json',
        )
        self.assertEqual(registered.status_code, 201)
        self.assertEqual(registered.data['role'], 'user')
        self.assertNotIn('password', registered.data)
        user = User.objects.get(username='buyer')
        self.assertTrue(user.check_password(credentials['password']))

        login = self.client.post(reverse('login'), credentials, format='json')
        self.assertEqual(login.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {login.data['token']}")
        profile = self.client.patch(
            reverse('user-profile'), {'email': 'buyer@example.com'}, format='json',
        )
        self.assertEqual(profile.status_code, 200)
        self.assertEqual(profile.data['email'], 'buyer@example.com')

        self.assertEqual(self.client.post(reverse('logout')).status_code, 204)
        self.assertEqual(self.client.get(reverse('user-profile')).status_code, 401)

    def test_invalid_password_returns_field_error(self):
        response = self.client.post(
            reverse('register'), {'username': 'buyer', 'password': '123'}, format='json',
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn('password', response.data)
        self.assertFalse(User.objects.filter(username='buyer').exists())

    def test_authenticated_user_can_delete_own_account(self):
        url = reverse('delete-user')
        self.assertEqual(self.client.delete(url).status_code, 401)
        user = User.objects.create_user(username='buyer')
        token = Token.objects.create(user=user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Token {token.key}')

        self.assertEqual(self.client.delete(url).status_code, 204)
        self.assertFalse(User.objects.filter(pk=user.pk).exists())
        self.assertEqual(self.client.get(reverse('user-profile')).status_code, 401)
