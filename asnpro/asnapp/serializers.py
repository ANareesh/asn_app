import re
from rest_framework import serializers
from .models import Profile, PendingRegistration

PHONE_RE = re.compile(r"^[6-9]\d{9}$")  # Indian 10-digit mobile

class RegisterStartSerializer(serializers.Serializer):
    phone = serializers.CharField()
    name = serializers.CharField()
    address = serializers.CharField()
    referred_by = serializers.CharField(required=False, allow_blank=True)

    def validate_phone(self, value):
        if not PHONE_RE.match(value):
            raise serializers.ValidationError("Enter a valid 10-digit mobile number.")
        return value

class RegisterVerifySerializer(serializers.Serializer):
    phone = serializers.CharField()
    code = serializers.CharField(min_length=4, max_length=6)

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ["phone", "address", "referred_by"]
