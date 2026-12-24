# Dashboard plan for Power BI

This is a plan for building the dashboard in Power BI. The dashboard on the live site is built in HTML and JavaScript.

## 1. Data

In Power BI Desktop, load the three files in `data/` with **Get data → Text/CSV**:
- `sales_waste.csv`: one row per store, product and week (6,240 rows)
- `stores.csv`: 8 stores with area and size
- `products.csv`: 30 products with category, shelf life and price

Check that `WeekStart` is a Date, and that the value columns are Decimal numbers.

## 2. Weeks table and relationships

Create a weeks table (**Modeling → New table**):

```dax
Weeks = DISTINCT ( sales_waste[WeekStart] )
```

Add a label column to the Weeks table, so the latest week can be picked by default:

```dax
Week Label =
VAR LatestWeek = MAX ( Weeks[WeekStart] )
RETURN
    IF ( Weeks[WeekStart] = LatestWeek, "Latest week", FORMAT ( Weeks[WeekStart], "d mmm yyyy" ) )
```

Set **Sort by column** on Week Label to WeekStart.

Relationships (many to one, single direction):
- sales_waste[StoreID] → stores[StoreID]
- sales_waste[ProductID] → products[ProductID]
- sales_waste[WeekStart] → Weeks[WeekStart]

Use the columns from stores, products and Weeks in slicers and charts, not the ones in sales_waste.

## 3. Measures

```dax
Sales = SUM ( sales_waste[SalesValue] )
Units Sold = SUM ( sales_waste[UnitsSold] )
Waste = SUM ( sales_waste[WasteValue] )
Units Wasted = SUM ( sales_waste[UnitsWasted] )
Waste % = DIVIDE ( [Waste], [Sales] )

Sales Last Week =
VAR ThisWeek = MAX ( Weeks[WeekStart] )
RETURN
    CALCULATE ( [Sales], REMOVEFILTERS ( Weeks ), Weeks[WeekStart] = ThisWeek - 7 )

Sales vs Last Week % = DIVIDE ( [Sales] - [Sales Last Week], [Sales Last Week] )

Waste RAG =
SWITCH ( TRUE (), [Waste %] < 0.05, "Green", [Waste %] <= 0.07, "Amber", "Red" )

Data Up To =
VAR LatestWeek = CALCULATE ( MAX ( Weeks[WeekStart] ), REMOVEFILTERS ( Weeks ) )
RETURN
    "Data up to " & FORMAT ( LatestWeek + 6, "d mmm yyyy" )
```

## 4. Pages

**Store manager**
- Slicers: Store, and Week Label (single select, set to "Latest week" before saving)
- Cards: Sales, Waste, Waste %, Sales vs Last Week %
- Table: top 10 waste lines. Columns: ProductName, Units Wasted, Waste, Waste %. Use a Top N filter: ProductName, top 10 by Waste.
- Table: Category, Sales, Sales Last Week, Sales vs Last Week %. Conditional formatting: red when Sales vs Last Week % is below −5%.

**Area manager**
- Slicer: Area
- Table or bar chart: StoreName, Sales, Waste, Waste %, sorted by Waste %, highest first
- Conditional formatting on Waste %: background colour from the Waste RAG measure (Format → Cell elements → Background colour → Format style: Field value)

**Category trend**
- Line chart: Weeks[WeekStart] on the x-axis, Waste % as the value, Category as the legend
- Tooltip: Waste and Sales

**Every page:** a card with Data Up To, and an info icon whose tooltip shows the KPI definitions.

## 5. Screenshots

Save in a folder called `dashboard`: `store-manager.png`, `area-manager.png`, `category-trend.png`, and the `.pbix` file.
