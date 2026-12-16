from django.urls import path
from .views import (
    WishlistDetailView,
    WishlistItemCreateView,
    WishlistItemDeleteView,
)

urlpatterns = [
    path("", WishlistDetailView.as_view(), name="wishlist-detail"),
    path("add/", WishlistItemCreateView.as_view(), name="wishlist-add"),
    path("remove/<uuid:pk>/", WishlistItemDeleteView.as_view(), name="wishlist-remove"),
]