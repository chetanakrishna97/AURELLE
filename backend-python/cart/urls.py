
from django.urls import path
from .views import (
    CartDetailView,
    CartItemCreateView,
    CartItemDeleteView,
    CartItemUpdateView,
)

urlpatterns = [
    path("", CartDetailView.as_view(), name="cart-detail"),
    path("add/", CartItemCreateView.as_view(), name="cart-add"),
    path("remove/<uuid:pk>/", CartItemDeleteView.as_view(), name="cart-remove"),
    path("update/<uuid:pk>/", CartItemUpdateView.as_view(), name="cart-update"),
]
