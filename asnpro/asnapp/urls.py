from django.urls import path
from .views import RegisterStartView, RegisterVerifyView, RegisterResendOTPView

urlpatterns = [
    path("register/start/", RegisterStartView.as_view(), name="register-start"),
    path("register/verify/", RegisterVerifyView.as_view(), name="register-verify"),
    path("register/resend-otp/", RegisterResendOTPView.as_view(), name="register-resend"),
]
