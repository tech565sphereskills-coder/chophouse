from django.apps import AppConfig
from django.db.models.signals import post_migrate


class ApiConfig(AppConfig):
    name = 'api'

    def ready(self):
        post_migrate.connect(_seed_defaults, sender=self)


def _seed_defaults(sender, **kwargs):
    from .models import Category, Item

    default_categories = ["Platter", "Bites", "Grill"]
    for name in default_categories:
        Category.objects.get_or_create(name=name, defaults={"is_custom": False})

    default_items = [
        {
            "id": "mega",
            "name": "Mega Party Platter",
            "short_desc": "60 puff puff, 50 samosa, 50 spring rolls, peppered gizzard & sausage. Feeds 25–30.",
            "long_desc": "Our biggest spread. Built for birthdays, intros and house parties. Stacked with golden puff puff, hand-folded beef samosa, crispy chicken spring rolls, peppered gizzard in scotch-bonnet sauce and char-grilled sausage. Comes with our house sweet-chili and yaji dips.",
            "price": 65000.0, "unit": "per platter", "tag": "Platter",
            "img": "mega", "gallery": ["mega", "event", "office", "puff"],
            "ingredients": ["Puff puff", "Beef samosa", "Spring rolls", "Peppered gizzard", "Chicken sausage", "House dips"],
            "serves": "25 – 30 guests", "prep_time": "4 – 5 hours notice",
            "hot": True, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "office",
            "name": "Office Lunch Pack",
            "short_desc": "Assorted small chops box for the team — 10 servings.",
            "long_desc": "The Monday-morning office favourite. A neatly portioned box with samosa, spring rolls, puff puff, gizzard and sausage in individual paper cups. Branded box, dipping sauces included.",
            "price": 28500.0, "unit": "per box (10 servings)", "tag": "Platter",
            "img": "office", "gallery": ["office", "mega", "samosa", "spring"],
            "ingredients": ["Samosa", "Spring rolls", "Puff puff", "Gizzard", "Sausage", "Sauce cups"],
            "serves": "8 – 10 people", "prep_time": "Order by 9 AM",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "couple",
            "name": "Couples Date Platter",
            "short_desc": "A romantic assorted plate for two — samosa, spring rolls, gizzard, sausage.",
            "long_desc": "Date night sorted. A curated assorted plate for two with hot bites, dips and a small bowl of peppered gizzard. Plated to share.",
            "price": 9500.0, "unit": "per platter", "tag": "Platter",
            "img": "couple", "gallery": ["couple", "gizzard", "sausage", "samosa"],
            "ingredients": ["Samosa", "Spring rolls", "Gizzard", "Sausage", "Puff puff", "Dips"],
            "serves": "2 people", "prep_time": "60 – 90 minutes",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "solo",
            "name": "Solo Chop Pack",
            "short_desc": "Personal pack — puff puff, samosa, spring roll, gizzard & a sausage.",
            "long_desc": "The perfect one-person treat. Just enough of everything to satisfy a craving — packed warm in a takeaway pack with a side of pepper sauce.",
            "price": 4500.0, "unit": "per pack", "tag": "Platter",
            "img": "solo", "gallery": ["solo", "puff", "spring", "samosa"],
            "ingredients": ["Puff puff", "Samosa", "Spring roll", "Gizzard", "Sausage"],
            "serves": "1 person", "prep_time": "45 – 60 minutes",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "puff",
            "name": "Puff Puff",
            "short_desc": "Pillow-soft golden balls dusted with sugar. 20 pieces.",
            "long_desc": "Our signature puff puff — yeast-risen, deep-fried until golden, fluffy inside, lightly dusted with sugar. Best eaten warm.",
            "price": 3500.0, "unit": "per 20 pieces", "tag": "Bites",
            "img": "puff", "gallery": ["puff", "solo", "office", "mega"],
            "ingredients": ["Flour", "Yeast", "Sugar", "Nutmeg"],
            "serves": "4 – 6 people", "prep_time": "30 – 45 minutes",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "samosa",
            "name": "Beef Samosa",
            "short_desc": "Crispy triangles stuffed with seasoned minced beef. 20 pieces.",
            "long_desc": "Flaky pastry triangles hand-folded around spiced minced beef, onions and bell peppers. Fried to a deep golden crisp and served with tamarind chutney.",
            "price": 8000.0, "unit": "per 20 pieces", "tag": "Bites",
            "img": "samosa", "gallery": ["samosa", "spring", "mega", "office"],
            "ingredients": ["Pastry", "Minced beef", "Onions", "Bell peppers", "Yaji spice"],
            "serves": "6 – 8 people", "prep_time": "45 – 60 minutes",
            "hot": True, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "spring",
            "name": "Spring Rolls",
            "short_desc": "Hand-rolled with chicken & veg, fried golden. 20 pieces.",
            "long_desc": "Crispy, shatter-light spring rolls filled with shredded chicken, cabbage and carrot. Served with sweet chili dipping sauce.",
            "price": 8000.0, "unit": "per 20 pieces", "tag": "Bites",
            "img": "spring", "gallery": ["spring", "samosa", "office", "mega"],
            "ingredients": ["Chicken", "Cabbage", "Carrot", "Spring roll wrappers", "Ginger"],
            "serves": "6 – 8 people", "prep_time": "45 – 60 minutes",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "gizzard",
            "name": "Peppered Gizzard",
            "short_desc": "Tender gizzard in our signature scotch-bonnet pepper sauce.",
            "long_desc": "Slow-simmered chicken gizzard tossed in a thick scotch-bonnet pepper sauce with onions and bell peppers. The Lagos classic — spicy, smoky, addictive.",
            "price": 7500.0, "unit": "per bowl", "tag": "Grill",
            "img": "gizzard", "gallery": ["gizzard", "sausage", "mega", "couple"],
            "ingredients": ["Chicken gizzard", "Scotch bonnet", "Onions", "Bell peppers", "Stock cubes"],
            "serves": "4 – 5 people", "prep_time": "60 minutes",
            "hot": True, "out_of_stock": False, "is_custom": False,
        },
        {
            "id": "sausage",
            "name": "Chicken Sausage Skewers",
            "short_desc": "Char-grilled chicken sausage with pepper & onion on bamboo skewers.",
            "long_desc": "Premium chicken sausages threaded with onions and peppers, char-grilled over open flame for that smoky finish. Served with pepper sauce.",
            "price": 6000.0, "unit": "per 10 skewers", "tag": "Grill",
            "img": "sausage", "gallery": ["sausage", "gizzard", "mega", "couple"],
            "ingredients": ["Chicken sausage", "Bell peppers", "Onions", "Suya rub"],
            "serves": "4 – 6 people", "prep_time": "45 minutes",
            "hot": False, "out_of_stock": False, "is_custom": False,
        },
    ]

    for item_data in default_items:
        Item.objects.get_or_create(id=item_data["id"], defaults=item_data)
