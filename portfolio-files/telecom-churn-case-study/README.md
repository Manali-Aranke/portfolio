# Why broadband customers leave: a churn case study

Self-initiated case study using public sample data ([IBM Telco Customer Churn on Kaggle](https://www.kaggle.com/datasets/blastchar/telco-customer-churn)). The company in the data is not real.

## At a glance

- **My role:** business analyst. I did the analysis, process design, requirements, rules, testing and dashboard.
- **What I made:** process map, 7 user stories, 11 UAT cases, a risk score, a cut-off decision, offer rules and a [live page](https://manali-aranke.vercel.app/customer-churn/) that shows them
- **Result:** 1,669 current customers score High risk, which is too many to call. Moving the cut-off to 7 points gives a call list of 366, and 66.8% of all customers with those scores had left.

## The problem

A broadband and phone provider loses customers every month. Most of them call to cancel, and by then it is usually too late. Retention offers are made only when a customer pushes for one, and each agent offers something different.

I wanted to answer two questions:
1. Which customers are most likely to leave?
2. What simple, fair offer should the retention team make before the customer calls to cancel?

## What I did

- Looked at 7,043 customer records and worked out the churn rate by contract type, tenure, internet service, tech support and payment method
- Mapped the cancellation process as it is today and how it could work
- Designed a simple risk score from 0 to 8 points that anyone can check by hand
- Wrote offer rules so each customer gets one offer, picked in a fixed order
- Wrote 7 user stories with acceptance criteria and 11 UAT test cases
- Built a live page with the main churn drivers, the score and the call list at any cut-off

## Process: before and after

![Before and after process map](process.png)

## What the data shows

- Customers on month-to-month contracts left at 42.7%, against 2.8% on two-year contracts.
- In their first year, 47.4% of customers left. After four years, only 9.5% did.
- Fibre customers left at 41.9%, against 19.0% on DSL.
- Customers without tech support left at 41.6%, against 15.2% with it.
- 1,669 current customers score as High risk. Together they pay $106,738 a month.

## Risk score

| Factor | Points |
|---|---|
| Month-to-month contract | 3 |
| Tenure of 12 months or less | 2 |
| Fibre optic internet | 1 |
| Has internet but no tech support | 1 |
| Pays by electronic check | 1 |

High risk is 5 points or more, Medium is 3 or 4, Low is 0 to 2. I kept it simple on purpose. A team lead can explain any score in one sentence, without a model.

The offer rules are in [retention-offer-rules.md](retention-offer-rules.md).

## Live page

The drivers, the score and the call list are on the live page: https://manali-aranke.vercel.app/customer-churn/

Moving the cut-off shows what the team gains and what it costs them.

## Testing

11 UAT cases are written out in [uat-cases.xlsx](uat-cases.xlsx), with steps and expected results. The live page runs 10 checks each time it loads, with expected values worked out separately from the source file.

## Assumptions and limits

- The sample has no complaints, faults or call history, so the score can't use them
- The offer values are my own examples and would need sign-off from finance
- A rule-based score is easier to explain than a model, but less precise

## What I'd do next

- Try the offers on a small group first and compare with a group that gets no call
- Add complaints and fault data, which this sample doesn't have
- Agree the offer budget with finance before going live

## Files

| File | What it is |
|---|---|
| process.png, process.drawio | Before and after process map (the .drawio file opens in draw.io) |
| user-stories.md | 7 user stories with acceptance criteria |
| uat-cases.xlsx | 11 test cases with steps and expected results |
| retention-offer-rules.md | Risk score, offer rules and worked examples |
| dashboard-plan.md | Plan for building the dashboard in Power BI: data prep, measures and pages |

**Tools:** Excel, draw.io, HTML and JavaScript (for the live page)
