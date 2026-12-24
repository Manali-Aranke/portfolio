# User stories: telecom churn

Priority uses MoSCoW (Must, Should, Could).

## US-01 See where customers leave (Must)
As a **retention manager**, I want to see the churn rate by contract type, tenure band and internet service on one page, so that I know where we lose the most customers.

**Acceptance criteria**
- Churn rate = customers who left ÷ all customers in the current filter
- Contract types shown: Month-to-month, One year, Two year
- Tenure bands: 0–12, 13–24, 25–48 and 49–72 months
- With no filters, the customer count matches the source file (7,043)

## US-02 Score every current customer (Must)
As a **retention manager**, I want every current customer to have a risk score and a risk band, so that the team calls the right people first.

**Acceptance criteria**
- Points follow retention-offer-rules.md, from 0 to 8
- High = 5 points or more, Medium = 3 or 4, Low = 0 to 2
- Only customers who haven't left (Churn = No) get a band
- The points for each factor can be seen for any customer

## US-03 Weekly call list (Must)
As a **retention agent**, I want a list of High-risk customers with a suggested offer, so that I can start calling on Monday morning.

**Acceptance criteria**
- Shows customer ID, contract, tenure, monthly charges, risk points and suggested offer
- Sorted by monthly charges, highest first
- Can be exported to Excel

## US-04 One offer per customer (Must)
As a **retention agent**, I want one suggested offer per customer, picked by fixed rules, so that customers are treated the same way whoever calls them.

**Acceptance criteria**
- Rules are checked in order, R1 to R6, and the first match wins
- Customers on two-year contracts get no offer (R1)
- Each customer has exactly one suggested offer, which can be "No offer"

## US-05 No repeat calls (Should)
As a **customer**, I don't want to be called again soon after I've said no, so that I don't feel pestered.

**Acceptance criteria**
- A customer who declines an offer is left off the call list for 90 days
- The sample data has no call history, so this story is for phase 2 and is not tested in this dashboard

## US-06 Revenue at risk (Should)
As a **finance analyst**, I want to see the monthly revenue at risk from High-risk customers, so that I can compare it with what the offers cost.

**Acceptance criteria**
- Revenue at risk = total monthly charges of current High-risk customers
- Shown next to the number of High-risk customers
- Changes with the page filters

## US-07 Filter by customer group (Could)
As the **head of customer service**, I want to filter every page by internet service and payment method, so that I can look at one group at a time.

**Acceptance criteria**
- The filters apply to every visual on every page
- Clearing the filters brings the totals back to the US-01 numbers
