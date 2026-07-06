from django.contrib import admin
from .models import Category, Item, Order

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'is_custom')

@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'price', 'tag', 'out_of_stock', 'is_custom')
    list_filter = ('tag', 'out_of_stock', 'is_custom')
    search_fields = ('name', 'id')

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'phone', 'subtotal', 'paid', 'status', 'fulfillment', 'created_at')
    list_filter = ('paid', 'status', 'fulfillment', 'created_at')
    search_fields = ('id', 'name', 'phone')

