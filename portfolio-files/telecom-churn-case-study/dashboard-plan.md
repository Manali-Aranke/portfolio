# Dashboard plan for Power BI

This is a plan for building the dashboard in Power BI. The dashboard on the live site is built in HTML and JavaScript.

## 1. Data

Download `WA_Fn-UseC_-Telco-Customer-Churn.csv` from [Kaggle](https://www.kaggle.com/datasets/blastchar/telco-customer-churn). It has one row per customer (7,043 rows).

In Power BI Desktop: **Get data → Text/CSV**, then **Transform data**.
- Rename the table to `Telco`
- `TotalCharges` loads as text because a few brand-new customers (tenure 0) have a blank value. Replace the blank with 0, then change the type to Decimal number.
- `SeniorCitizen` is 0 or 1. Replace 0 with No and 1 with Yes so it reads better on charts.

## 2. Calculated columns

```dax
Tenure Band =
SWITCH (
    TRUE (),
    Telco[tenure] <= 12, "0–12",
    Telco[tenure] <= 24, "13–24",
    Telco[tenure] <= 48, "25–48",
    "49–72"
)

Risk Points =
VAR ContractPoints = IF ( Telco[Contract] = "Month-to-month", 3, 0 )
VAR TenurePoints = IF ( Telco[tenure] <= 12, 2, 0 )
VAR FibrePoints = IF ( Telco[InternetService] = "Fiber optic", 1, 0 )
VAR SupportPoints = IF ( Telco[TechSupport] = "No", 1, 0 )
VAR PaymentPoints = IF ( Telco[PaymentMethod] = "Electronic check", 1, 0 )
RETURN
    ContractPoints + TenurePoints + FibrePoints + SupportPoints + PaymentPoints

Risk Band =
IF (
    Telco[Churn] = "No",
    SWITCH ( TRUE (), Telco[Risk Points] >= 5, "High", Telco[Risk Points] >= 3, "Medium", "Low" )
)

Suggested Offer =
VAR Band = Telco[Risk Band]
VAR IsMonthToMonth = Telco[Contract] = "Month-to-month"
VAR IsHighOrMedium = Band IN { "High", "Medium" }
RETURN
    SWITCH (
        TRUE (),
        ISBLANK ( Band ), BLANK (),
        Telco[Contract] = "Two year", "R1 No offer",
        Band = "High" && IsMonthToMonth && Telco[tenure] <= 12, "R2 12-month contract, 10% off",
        IsHighOrMedium && Telco[InternetService] = "Fiber optic" && Telco[TechSupport] = "No", "R3 6 months free tech support",
        IsHighOrMedium && Telco[PaymentMethod] = "Electronic check", "R4 $5 credit for automatic payment",
        Band = "Medium" && IsMonthToMonth && Telco[tenure] > 24, "R5 Price fixed on one-year contract",
        "R6 No offer"
    )
```

`TechSupport` is "No" only for customers who have internet, so "No internet service" never scores a point.

## 3. Measures

```dax
Customers = COUNTROWS ( Telco )
Churned = CALCULATE ( [Customers], Telco[Churn] = "Yes" )
Churn Rate = DIVIDE ( [Churned], [Customers] )
High Risk Customers = CALCULATE ( [Customers], Telco[Risk Band] = "High" )
Revenue at Risk = CALCULATE ( SUM ( Telco[MonthlyCharges] ), Telco[Risk Band] = "High" )
```

Format Churn Rate as a percentage with 1 decimal place, and Revenue at Risk as currency.

## 4. Pages

**Overview**
- Cards: Customers, Churned, Churn Rate, High Risk Customers, Revenue at Risk
- Bar chart: Churn Rate by Contract
- Column chart: Churn Rate by Tenure Band
- Bar chart: Churn Rate by InternetService

**Churn drivers**
- Bar charts: Churn Rate by TechSupport, PaymentMethod, OnlineSecurity and SeniorCitizen
- Matrix: Contract down the side, InternetService across the top, Churn Rate in the cells

**Call list**
- Table: customerID, Contract, tenure, MonthlyCharges, Risk Points, Suggested Offer
- Filter on this visual: Risk Band = High
- Sort by MonthlyCharges, highest first

**On every page:** slicers for InternetService and PaymentMethod. Use View → Sync slicers so they work across all pages.

## 5. Screenshots

Save in a folder called `dashboard`: `overview.png`, `drivers.png`, `call-list.png`, and the `.pbix` file.
