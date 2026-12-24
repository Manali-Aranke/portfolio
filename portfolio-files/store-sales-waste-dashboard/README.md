# Store sales and waste dashboard

Self-initiated case study with synthetic data for a made-up chain of 8 grocery stores called Greenleaf. The data and the script that makes it are in [data/](data/).

## At a glance

- **My role:** business analyst. I did the process design, KPI definitions, requirements, testing and dashboard.
- **What I made:** process map, KPI definitions, 7 user stories, 12 UAT cases and a Power BI dashboard
- **Result:** the dashboard shows one store wasting 10.4% of its sales, twice the chain average, and which lines to act on first

## The problem

Fresh food that doesn't sell gets thrown away. In many stores, waste is written on paper at closing and typed up later. Head office joins the store spreadsheets by hand and sends a weekly report on Wednesday. By then the next orders have already gone in, so the same lines get wasted again.

I saw this first-hand as a team lead at Co-op. On a Monday morning a store manager wants two answers: what sold last week, and what did we throw away?

## What I did

- Mapped how waste is recorded and reported today, and a simpler weekly routine
- Wrote KPI definitions so every store works out waste the same way
- Wrote 7 user stories for store managers, area managers, category managers and head office
- Built a Power BI dashboard on 26 weeks of data: 8 stores, 30 products, 6,240 rows
- Tested it with 12 UAT cases, checking the numbers against Excel

## Process: before and after

![Before and after process map](process.png)

## What the data shows

- Waste was 5.9% of sales over 26 weeks: £51,400 thrown away against £873,100 sold.
- Lakeside wastes 10.4% of its sales, almost twice the chain average. It is a medium-sized store, but it accounts for nearly a quarter of all waste.
- Bakery (9.7%) and ready meals (8.6%) have the highest waste rates. Ready meals cost the most in money: £17,200, a third of all waste.
- Chicken sandwiches are the most wasted single line (£6,100).
- In two hot weeks in July, waste on strawberries and salad bags jumped from about 7% to about 20%.
- Tins, pasta and rice waste almost nothing (0.2%), so the effort should go into fresh food.

The data is synthetic, so I built these patterns in on purpose. The point of the project is to show that the dashboard and the weekly routine would catch them.

## What I'd recommend to the business

- **Lakeside:** compare order quantities with sales for its top 10 waste lines, and cut the worst ones first
- **Summer ordering:** check the weather forecast before ordering soft fruit and salads
- **Sandwiches and ready meals:** try reducing prices earlier in the evening in two stores, and compare waste with two stores that don't

## Targets used in the dashboard

Waste % is green under 5%, amber from 5% to 7%, and red over 7%. These targets are my own for this case study. Full definitions are in [kpi-definitions.md](kpi-definitions.md).

## Dashboard

![Store manager page](dashboard/store-manager.png)

## Testing

12 test cases in [uat-cases.xlsx](uat-cases.xlsx). [__] passed first time. [Write one or two lines on what failed and what you changed.]

## Assumptions and limits

- The data is synthetic, and the waste targets are my own for this case study
- Waste is valued at selling price because that's in the data. Cost price would give a lower number.
- Weekly data hides patterns by day of the week

## What I'd do next

- Value waste at cost price as well as selling price
- Add sales of reduced-price items, to see whether earlier reductions help
- Move from weekly to daily data

## Files

| File | What it is |
|---|---|
| process.png, process.drawio | Before and after process map |
| user-stories.md | 7 user stories with acceptance criteria |
| kpi-definitions.md | What each number means and how it's worked out |
| uat-cases.xlsx | 12 test cases and results |
| dashboard-plan.md | Data model, measures and pages |
| data/ | stores.csv, products.csv, sales_waste.csv and make_data.py, the Python script that made them |
| dashboard/ | Screenshots and the Power BI file |

**Tools:** Power BI Desktop, Excel, draw.io, Python (only for the sample data)
