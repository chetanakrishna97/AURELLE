
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from .models import Order, OrderItem, Coupon
from customers.models import Address
from products.models import ProductVariant


class OrderItemSerializer(serializers.ModelSerializer):
    product_id = serializers.UUIDField(
        source="variant.product.id",
        read_only=True
    )

    product_name = serializers.CharField(
        source="variant.product.name",
        read_only=True
    )

    size = serializers.CharField(
        source="variant.size",
        read_only=True
    )

    color = serializers.CharField(
        source="variant.color",
        read_only=True
    )

    image = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "variant",
            "product_id",
            "product_name",
            "size",
            "color",
            "image",
            "quantity",
            "price_at_time",
            "created_at",
        ]
        read_only_fields = fields

    def get_image(self, obj):
        images = obj.variant.product.images

        image = images.filter(is_primary=True).first()

        if not image:
            image = images.first()

        return image.image_url if image else ""


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "address",
            "total_amount",
            "status",
            "tracking_number",
            "items",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "total_amount",
            "status",
            "tracking_number",
            "created_at",
            "updated_at",
        ]


class OrderCreateItemSerializer(serializers.Serializer):
    variant = serializers.UUIDField()
    quantity = serializers.IntegerField(min_value=1)


class OrderCreateSerializer(serializers.Serializer):
    address = serializers.UUIDField()
    items = OrderCreateItemSerializer(many=True)

    def validate(self, attrs):
        request = self.context["request"]

        try:
            address = Address.objects.get(
                id=attrs["address"],
                user=request.user
            )
        except Address.DoesNotExist:
            raise serializers.ValidationError({
                "address": "Invalid delivery address."
            })

        if not attrs["items"]:
            raise serializers.ValidationError({
                "items": "Your cart is empty."
            })

        attrs["address_object"] = address

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        user = self.context["request"].user
        address = validated_data["address_object"]

        total = Decimal("0.00")
        order_items = []

        for item in validated_data["items"]:
            try:
                variant = ProductVariant.objects.select_for_update().get(
                    id=item["variant"]
                )
            except ProductVariant.DoesNotExist:
                raise serializers.ValidationError({
                    "items": "A selected product variant does not exist."
                })

            quantity = item["quantity"]

            if variant.stock_quantity < quantity:
                raise serializers.ValidationError({
                    "items": (
                        f"Insufficient stock for {variant.product.name}."
                    )
                })

            price = (
                variant.price_override
                if variant.price_override is not None
                else variant.product.base_price
            )

            total += Decimal(str(price)) * quantity

            order_items.append({
                "variant": variant,
                "quantity": quantity,
                "price": price
            })

        order = Order.objects.create(
            user=user,
            address=address,
            total_amount=total,
            status="PENDING"
        )

        for item in order_items:
            OrderItem.objects.create(
                order=order,
                variant=item["variant"],
                quantity=item["quantity"],
                price_at_time=item["price"]
            )

            variant = item["variant"]
            variant.stock_quantity -= item["quantity"]

            variant.save(update_fields=["stock_quantity"])

        return order


class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = "__all__"
        read_only_fields = ["id", "created_at"]
