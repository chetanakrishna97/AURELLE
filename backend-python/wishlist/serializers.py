
from rest_framework import serializers
from .models import Wishlist, WishlistItem
from products.models import Product


class WishlistProductSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ["id", "name", "slug", "base_price", "description", "image"]

    def get_image(self, obj):
        image = obj.images.filter(is_primary=True).first()

        if not image:
            image = obj.images.first()

        return image.image_url if image else ""


class WishlistItemSerializer(serializers.ModelSerializer):
    product_details = WishlistProductSerializer(
        source="product",
        read_only=True
    )
    product = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all()
    )

    class Meta:
        model = WishlistItem
        fields = [
            "id",
            "wishlist",
            "product",
            "product_details",
            "created_at"
        ]
        read_only_fields = ["id", "wishlist", "created_at"]


class WishlistSerializer(serializers.ModelSerializer):
    items = WishlistItemSerializer(many=True, read_only=True)

    class Meta:
        model = Wishlist
        fields = ["id", "user", "items", "created_at"]
        read_only_fields = ["id", "user", "created_at"]
