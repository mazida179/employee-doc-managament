from django.shortcuts import render
from rest_framework import viewsets
from django.contrib.auth import get_user_model

User = get_user_model()
# Create your views here.

from djoser.views import UserViewSet

print(UserViewSet.serializer_class)