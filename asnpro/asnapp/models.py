from django.db import models
from django.contrib.auth.models import User

class OTPCode(models.Model):
    phone = models.CharField(max_length=15, db_index=True)
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    is_used = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.phone} - {self.code}"

class PendingRegistration(models.Model):
    """
    Stores form data after 'Submit' and waits for OTP verification.
    """
    phone = models.CharField(max_length=15, unique=True)
    name = models.CharField(max_length=120)
    address = models.TextField()
    referred_by = models.CharField(max_length=15, blank=True, default="")
    otp = models.ForeignKey(OTPCode, on_delete=models.CASCADE, related_name="pending_regs")
    created_at = models.DateTimeField(auto_now_add=True)

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    phone = models.CharField(max_length=15, unique=True)
    address = models.TextField()
    referred_by = models.CharField(max_length=15, blank=True, default="")
