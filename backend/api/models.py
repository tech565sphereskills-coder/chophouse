from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    is_custom = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Item(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=200)
    short_desc = models.TextField(blank=True, default="")
    long_desc = models.TextField(blank=True, default="")
    price = models.FloatField()
    unit = models.CharField(max_length=100, default="per pack")
    tag = models.CharField(max_length=100)
    img = models.TextField(blank=True, default="")
    gallery = models.JSONField(default=list, blank=True)
    ingredients = models.JSONField(default=list, blank=True)
    serves = models.CharField(max_length=100, blank=True, default="")
    prep_time = models.CharField(max_length=100, blank=True, default="")
    hot = models.BooleanField(default=False)
    out_of_stock = models.BooleanField(default=False)
    is_custom = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class Order(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=200, blank=True, default="")
    phone = models.CharField(max_length=50, blank=True, default="")
    address = models.TextField(blank=True, default="")
    note = models.TextField(blank=True, default="")
    subtotal = models.FloatField()
    items = models.JSONField()
    paid = models.BooleanField(default=False)
    status = models.CharField(max_length=50, default="Pending")
    fulfillment = models.CharField(max_length=50, default="delivery")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} by {self.name or 'Guest'}"
