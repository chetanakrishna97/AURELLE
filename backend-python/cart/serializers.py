
from rest_framework import serializers

from .models import Cart, CartItem
from products.models import ProductVariant


class CartItemSerializer(serializers.ModelSerializer):
    variant_details = serializers.SerializerMethodField()

    variant = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.all()
    )

    class Meta:
        model = CartItem
        fields = [
            "id",
            "cart",
            "variant",
            "variant_details",
            "quantity",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "cart",
            "created_at",
        ]

    def get_variant_details(self, obj):
        variant = obj.variant
        product = variant.product

        image = product.images.filter(is_primary=True).first()

        if not image:
            image = product.images.first()

        return {
            "id": str(variant.id),
            "product_id": str(product.id),
            "product_name": product.name,
            "product_price": str(product.base_price),
            "price_override": (
                str(variant.price_override)
                if variant.price_override is not None
                else None
            ),
            "size": variant.size,
            "color": variant.color,
            "stock_quantity": variant.stock_quantity,
            "image": image.image_url if image else "",
        }


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)

    class Meta:
        model = Cart
        fields = "__all__"
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]
