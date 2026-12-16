from django.urls import path

from .views import (
    AddressListCreateView,
    AddressDetailView,
    ReviewListCreateView,
    FeedbackCreateView,
)

urlpatterns = [
    path("addresses/", AddressListCreateView.as_view(), name="address-list"),
    path("addresses/<uuid:pk>/", AddressDetailView.as_view(), name="address-detail"),
    path("reviews/", ReviewListCreateView.as_view(), name="review-list"),
    path("feedback/", FeedbackCreateView.as_view(), name="feedback-create"),
]