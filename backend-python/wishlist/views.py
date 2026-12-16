
from rest_framework import generics, permissions, status
from rest_framework.response import Response

from .models import Wishlist, WishlistItem
from .serializers import WishlistSerializer, WishlistItemSerializer


class WishlistDetailView(generics.RetrieveAPIView):
    serializer_class = WishlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        wishlist, created = Wishlist.objects.get_or_create(
            user=self.request.user
        )
        return wishlist


class WishlistItemCreateView(generics.CreateAPIView):
    serializer_class = WishlistItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        wishlist, created = Wishlist.objects.get_or_create(
            user=request.user
        )

        item, created = WishlistItem.objects.get_or_create(
            wishlist=wishlist,
            product=serializer.validated_data["product"]
        )

        output = self.get_serializer(item)

        return Response(
            output.data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK
        )


class WishlistItemDeleteView(generics.DestroyAPIView):
    serializer_class = WishlistItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return WishlistItem.objects.filter(
            wishlist__user=self.request.user
        )
