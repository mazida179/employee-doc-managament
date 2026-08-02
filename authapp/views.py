from django.shortcuts import render
from rest_framework import viewsets
from django.contrib.auth import get_user_model
from djoser.views import UserViewSet

User = get_user_model()
# Create your views here.
