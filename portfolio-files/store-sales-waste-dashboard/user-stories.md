# User stories: store sales and waste

Priority uses MoSCoW (Must, Should, Could).

## US-01 Top waste lines in my store (Must)
As a **store manager**, I want to see my top 10 products by waste value for last week, so that I can cut orders on those lines.

**Acceptance criteria**
- Ranked by waste value, highest first, exactly 10 rows
- Shows units wasted, waste value and waste %
- Opens on the latest week without me having to pick it

## US-02 Sales against last week (Must)
As a **store manager**, I want to see sales by category against the week before, so that I can spot a problem early.

**Acceptance criteria**
- Change % = (this week − last week) ÷ last week
- Shown for each category
- Shown in red when sales are down by more than 5%

## US-03 Store league table (Must)
As an **area manager**, I want all stores ranked by waste %, with a colour for each, so that I know which stores to call first.

**Acceptance criteria**
- All 8 stores, highest waste % first
- Green under 5%, amber from 5% to 7%, red over 7%
- Can be filtered by area

## US-04 Waste trend by category (Should)
As a **category manager**, I want to see waste % by category over 26 weeks, so that I can spot seasonal problems.

**Acceptance criteria**
- One line per category, one point per week
- Hovering over a point shows waste value and sales value

## US-05 Filters (Must)
As **any user**, I want to filter by store, area, category and week, so that I only see what I'm responsible for.

**Acceptance criteria**
- Filters apply to every visual on the page
- With no filters, totals match the source data

## US-06 Clear definitions (Should)
As **any user**, I want to see how each number is worked out, so that everyone reads the dashboard the same way.

**Acceptance criteria**
- Each KPI has a tooltip or info icon with its definition
- The wording matches kpi-definitions.md

## US-07 Know how fresh the data is (Could)
As **head office**, I want every page to show how recent the data is, so that nobody acts on old numbers.

**Acceptance criteria**
- Every page shows "Data up to" with the last day of the latest week
- In a live set-up, the data would refresh at 6am every Monday. That needs Power BI Service, so it's out of scope here.
