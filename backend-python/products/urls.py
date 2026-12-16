
from django.urls import path

from .views import (
    ProductListView,
    ProductDetailView,
    ProductDetailByIdView,
    CategoryListView,
    CollectionListView,
)

urlpatterns = [
    path("", ProductListView.as_view(), name="product-list"),
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("collections/", CollectionListView.as_view(), name="collection-list"),

    # UUID lookup - used by React frontend
    path("<uuid:pk>/", ProductDetailByIdView.as_view(), name="product-detail-by-id"),

    # Slug lookup - for readable product URLs
    path("<slug:slug>/", ProductDetailView.as_view(), name="product-detail"),
]
