import random, datetime
from django.utils import timezone
from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .utils.sms import send_sms  
import random
import requests
from django.utils import timezone
from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import OTPCode, PendingRegistration, Profile
from .serializers import RegisterStartSerializer, RegisterVerifySerializer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

OTP_EXPIRY_SECONDS = 60  # as per UI: "Valid up to 60 sec only"

def _generate_code():
    return f"{random.randint(100000, 999999)}"

def _issue_tokens(user):
    refresh = RefreshToken.for_user(user)
    return str(refresh.access_token), str(refresh)





# MSG91 credentials (store in settings.py ideally)
MSG91_AUTH_KEY = "464862A2OdE45Uk68a174c7P1"
MSG91_TEMPLATE_ID = "68a1771df26e4c500764f2e4"
MSG91_SENDER_ID = "ADIARY"   # e.g., "ADTEXT"


def send_sms_msg91(phone, otp_code):
    """
    Send OTP via MSG91 API.
    You must create a template in MSG91 portal with {{otp}} variable.
    """
    url = "https://api.msg91.com/api/v5/otp"
    params = {
        "template_id": MSG91_TEMPLATE_ID,
        "mobile": phone,              # Ensure country code (e.g. 91XXXXXXXXXX)
        "authkey": MSG91_AUTH_KEY,
        "otp": otp_code,
    }
    response = requests.get(url, params=params)
    return response.json()


class RegisterStartView(APIView):
    """
    Step 1: User provides phone number, we generate OTP and send via MSG91.
    """

    def post(self, request):
        phone = request.data.get("phone")

        if not phone:
            return Response(
                {"error": "Phone number is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Generate OTP (6-digit)
        otp_code = str(random.randint(100000, 999999))

        # Save OTP in DB
        otp = OTPCode.objects.create(phone=phone, code=otp_code, created_at=timezone.now())

        # Send OTP via MSG91
        response_data = send_sms_msg91(phone, otp.code)

        # MSG91 returns a JSON response (check for "type": "success")
        if response_data.get("type") == "success":
            return Response(
                {"message": "OTP sent successfully via MSG91"},
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {
                    "error": "Failed to send OTP",
                    "details": response_data,
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

class RegisterResendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        phone = request.data.get("phone")
        if not phone:
            return Response({"detail": "phone is required"}, status=400)

        # Ensure pending exists
        pending = PendingRegistration.objects.filter(phone=phone).first()
        if not pending:
            return Response({"detail": "No pending registration for this phone."}, status=400)

        OTPCode.objects.filter(phone=phone, is_used=False).update(is_used=True)
        otp = OTPCode.objects.create(phone=phone, code=_generate_code())
        pending.otp = otp
        pending.save()

        print(f"[DEV] RESEND OTP for {phone}: {otp.code}")

        return Response({"message": "OTP resent", "valid_for": OTP_EXPIRY_SECONDS}, status=200)

class RegisterVerifyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        s = RegisterVerifySerializer(data=request.data)
        s.is_valid(raise_exception=True)
        phone, code = s.validated_data["phone"], s.validated_data["code"]

        otp = OTPCode.objects.filter(phone=phone, code=code, is_used=False).order_by("-created_at").first()
        if not otp:
            return Response({"detail": "Invalid OTP."}, status=400)

        if (timezone.now() - otp.created_at).total_seconds() > OTP_EXPIRY_SECONDS:
            return Response({"detail": "OTP expired."}, status=400)

        pending = PendingRegistration.objects.filter(phone=phone, otp=otp).first()
        if not pending:
            return Response({"detail": "No pending registration."}, status=400)

        # Mark OTP used
        otp.is_used = True
        otp.save()

        # Create/get user
        user, created = User.objects.get_or_create(username=phone, defaults={"first_name": pending.name})
        if created:
            user.is_active = True
            user.save()

        # Create/update profile
        Profile.objects.update_or_create(
            user=user,
            defaults={"phone": phone, "address": pending.address, "referred_by": pending.referred_by},
        )

        # Cleanup pending
        pending.delete()

        access, refresh = _issue_tokens(user)
        return Response(
            {
                "message": "Registered successfully",
                "access": access,
                "refresh": refresh,
                "user": {"username": user.username, "name": user.first_name},
            },
            status=200,
        )
    
class LogoutView(APIView):
    """
    Blacklist refresh token (SimpleJWT) and let client forget access token.
    """
    permission_classes = [AllowAny]  # allow even if access expired; we only need refresh value

    def post(self, request):
        refresh = request.data.get("refresh")
        if not refresh:
            return Response({"detail": "refresh token required"}, status=400)
        try:
            token = RefreshToken(refresh)
            token.blacklist()
        except TokenError:
            # already blacklisted or invalid
            pass
        return Response({"detail": "logged out"}, status=200)




class HomeSummaryView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        # Replace with real queries
        user = request.user
        data = {
            "unread_notifications": getattr(user, "unread_notifications_count", 0),
            "pending_orders": 0,          # e.g., Order.objects.filter(user=user, status="pending").count()
            "subscriptions_count": 0,     # e.g., Subscription.objects.filter(user=user, is_active=True).count()
        }
        return Response(data, status=200)



