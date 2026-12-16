
from django.contrib import admin
from .models import (
    Category,
    Product,
    Collection,
    CollectionProduct,
    ProductImage,
    ProductVariant,
)

admin.site.register(Category)
admin.site.register(Product)
admin.site.register(Collection)
admin.site.register(CollectionProduct)
admin.site.register(ProductImage)
admin.site.register(ProductVariant)
