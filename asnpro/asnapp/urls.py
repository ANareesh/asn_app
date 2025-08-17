from django.urls import path
from .views import RegisterStartView, RegisterVerifyView, RegisterResendOTPView,HomeSummaryView, LogoutView

urlpatterns = [
    path("register/start/", RegisterStartView.as_view(), name="register-start"),
    path("register/verify/", RegisterVerifyView.as_view(), name="register-verify"),
    path("register/resend-otp/", RegisterResendOTPView.as_view(), name="register-resend"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    # dashboard-specific
    path("api/home/", HomeSummaryView.as_view(), name="user-home"),
    
]
