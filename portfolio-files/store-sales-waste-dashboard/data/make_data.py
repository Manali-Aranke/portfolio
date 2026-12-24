"""Makes the synthetic data for the store sales and waste case study.

Greenleaf is a made-up chain of 8 grocery stores. The numbers are random, but they follow a few simple
patterns (for example, bakery and ready meals waste more than tins and pasta, and one store over-orders),
so the dashboard has something to find.

Run it with:  python make_data.py
It writes stores.csv, products.csv and sales_waste.csv next to this file.
"""
import csv
import random
from datetime import date, timedelta
from pathlib import Path

random.seed(2026)  # same numbers every time the script runs
HERE = Path(__file__).parent

FIRST_WEEK = date(2026, 4, 6)  # a Monday
WEEKS = 26

STORES = [
    # id, name, area, size
    ("S01", "Riverside", "North", "Large"),
    ("S02", "Market Street", "North", "Medium"),
    ("S03", "Station Road", "North", "Small"),
    ("S04", "Hillview", "South", "Large"),
    ("S05", "Lakeside", "South", "Medium"),
    ("S06", "Old Town", "South", "Small"),
    ("S07", "Park Lane", "East", "Medium"),
    ("S08", "Canal Side", "East", "Small"),
]
SIZE_FACTOR = {"Small": 0.6, "Medium": 1.0, "Large": 1.5}

# How much each store over-orders compared with an average store. Lakeside is the worst.
STORE_WASTE_FACTOR = {"S01": 1.0, "S02": 0.7, "S03": 1.1, "S04": 0.9,
                      "S05": 1.9, "S06": 1.2, "S07": 0.8, "S08": 1.3}

PRODUCTS = [
    # id, name, category, shelf life in days, price in £, units a week in a medium store
    ("P01", "White bread 800g", "Bakery", 3, 1.10, 140),
    ("P02", "Wholemeal bread 800g", "Bakery", 3, 1.35, 90),
    ("P03", "Croissants 4 pack", "Bakery", 2, 1.75, 60),
    ("P04", "Bagels 5 pack", "Bakery", 4, 1.50, 45),
    ("P05", "Doughnuts 4 pack", "Bakery", 2, 1.60, 50),
    ("P06", "Bananas 5 pack", "Fruit & Veg", 5, 0.95, 160),
    ("P07", "Tomatoes 6 pack", "Fruit & Veg", 6, 1.00, 90),
    ("P08", "Strawberries 400g", "Fruit & Veg", 3, 2.50, 70),
    ("P09", "Salad bag 120g", "Fruit & Veg", 4, 1.20, 80),
    ("P10", "Broccoli", "Fruit & Veg", 6, 0.70, 75),
    ("P11", "Avocados 2 pack", "Fruit & Veg", 4, 1.80, 40),
    ("P12", "Milk 2 litre", "Dairy", 8, 1.55, 220),
    ("P13", "Greek yoghurt 500g", "Dairy", 14, 1.90, 55),
    ("P14", "Cheddar 400g", "Dairy", 30, 3.40, 60),
    ("P15", "Butter 250g", "Dairy", 30, 2.10, 50),
    ("P16", "Double cream 300ml", "Dairy", 7, 1.45, 35),
    ("P17", "Chicken breast 600g", "Meat & Fish", 6, 4.50, 70),
    ("P18", "Beef mince 500g", "Meat & Fish", 5, 3.90, 60),
    ("P19", "Salmon fillets 2 pack", "Meat & Fish", 5, 4.20, 35),
    ("P20", "Pork sausages 8 pack", "Meat & Fish", 7, 2.75, 55),
    ("P21", "Chicken sandwich", "Ready Meals", 2, 3.20, 110),
    ("P22", "Pasta salad", "Ready Meals", 3, 2.80, 50),
    ("P23", "Lasagne ready meal", "Ready Meals", 5, 3.75, 45),
    ("P24", "Chicken tikka masala ready meal", "Ready Meals", 5, 3.95, 50),
    ("P25", "Sushi box", "Ready Meals", 2, 4.00, 25),
    ("P26", "Pasta 500g", "Grocery", 365, 0.95, 80),
    ("P27", "Basmati rice 1kg", "Grocery", 365, 1.85, 45),
    ("P28", "Chopped tomatoes 400g", "Grocery", 365, 0.65, 90),
    ("P29", "Corn flakes 500g", "Grocery", 270, 2.40, 40),
    ("P30", "Crisps 6 pack", "Grocery", 120, 2.10, 70),
]

# Share of units sold that is thrown away, for an average store
CATEGORY_WASTE = {"Bakery": 0.09, "Fruit & Veg": 0.07, "Ready Meals": 0.08,
                  "Meat & Fish": 0.04, "Dairy": 0.03, "Grocery": 0.005}

SUMMER_LINES = {"P08", "P09", "P22"}  # strawberries, salad bags and pasta salad sell more in summer
HOT_WEEK_LINES = {"P08", "P09"}  # and go off faster in very hot weeks
HOT_WEEKS = {date(2026, 7, 13), date(2026, 7, 20)}


def main():
    with open(HERE / "stores.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["StoreID", "StoreName", "Area", "StoreSize"])
        w.writerows(STORES)

    with open(HERE / "products.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["ProductID", "ProductName", "Category", "ShelfLifeDays", "UnitPrice"])
        w.writerows([p[:5] for p in PRODUCTS])

    with open(HERE / "sales_waste.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["WeekStart", "StoreID", "ProductID", "UnitsSold", "SalesValue", "UnitsWasted", "WasteValue"])
        for week in range(WEEKS):
            week_start = FIRST_WEEK + timedelta(weeks=week)
            summer = week_start.month in (6, 7, 8)
            for store_id, _, _, size in STORES:
                for product_id, _, category, _, price, weekly_units in PRODUCTS:
                    demand = weekly_units * SIZE_FACTOR[size] * random.uniform(0.85, 1.15)
                    if summer and product_id in SUMMER_LINES:
                        demand *= 1.35
                    units_sold = round(demand)

                    waste_rate = CATEGORY_WASTE[category] * STORE_WASTE_FACTOR[store_id] * random.uniform(0.6, 1.4)
                    if week_start in HOT_WEEKS and product_id in HOT_WEEK_LINES:
                        waste_rate *= 2.5
                    units_wasted = round(units_sold * waste_rate)

                    w.writerow([week_start.isoformat(), store_id, product_id, units_sold,
                                round(units_sold * price, 2), units_wasted, round(units_wasted * price, 2)])


if __name__ == "__main__":
    main()
