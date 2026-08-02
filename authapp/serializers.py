# serializers.py

from djoser.serializers import UserSerializer
from django.contrib.auth import get_user_model
from djoser.serializers import UserCreateSerializer
from rest_framework import serializers
User = get_user_model()

class CustomUserSerializer(UserSerializer):
    groups = serializers.SlugRelatedField(many=True, read_only=True, slug_field='name')
    class Meta(UserSerializer.Meta):
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "is_staff",
            "is_active",
            "groups",
            "date_joined",
        )

class CustomUserCreateSerializer(UserCreateSerializer):
    class Meta(UserCreateSerializer.Meta):
        model = User
        fields = (
            "id",
            "username",
            "password",
            "email",
            "first_name",
            "last_name",
        )

    def create(self, validated_data):
        print("CustomUserCreateSerializer is being used")
        return super().create(validated_data)