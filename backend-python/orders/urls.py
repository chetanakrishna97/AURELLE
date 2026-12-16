
from django.urls import path
from .views import (
    OrderListCreateView,
    OrderDetailView,
    CouponListView,
)

urlpatterns = [
    path("", OrderListCreateView.as_view(), name="order-list"),
    path("coupons/", CouponListView.as_view(), name="coupon-list"),
    path("<uuid:pk>/", OrderDetailView.as_view(), name="order-detail"),
]
