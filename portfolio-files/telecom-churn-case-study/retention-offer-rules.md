# Risk score and retention offer rules

These are example rules I wrote for this case study. In a real company, the offer values would need sign-off from finance first.

## Risk score

Only current customers (Churn = No) are scored.

| Factor | Points |
|---|---|
| Month-to-month contract | 3 |
| Tenure of 12 months or less | 2 |
| Fibre optic internet | 1 |
| Has internet but no tech support | 1 |
| Pays by electronic check | 1 |

The highest possible score is 8.

| Points | Risk band |
|---|---|
| 5 to 8 | High |
| 3 to 4 | Medium |
| 0 to 2 | Low |

**Why these factors:** they show the biggest gaps in churn rate in the data (see the README). Contract type gets the most points because it has the biggest gap.

## Offer rules

Check the rules in order. The first rule that matches gives the offer. Each customer gets one offer only.

| Rule | Who it applies to | Offer |
|---|---|---|
| R1 | Two-year contract | No offer, as they are already tied in |
| R2 | High risk, month-to-month, tenure of 12 months or less | 12-month contract with 10% off for the first year |
| R3 | High or Medium risk, fibre, no tech support | 6 months of free tech support |
| R4 | High or Medium risk, pays by electronic check | $5 bill credit for switching to automatic payment |
| R5 | Medium risk, month-to-month, tenure over 24 months | One-year contract with the price fixed for 12 months |
| R6 | Everyone else | No offer |

## Guard rails

- A customer who says no is not called again for 90 days
- A discount can't be more than 15% of the customer's monthly charge
- Agents can't change the offer. If they think it's wrong, they raise it with their team lead.

## Worked examples

| Customer | Points | Band | Rule | Offer |
|---|---|---|---|---|
| Month-to-month, 5 months, fibre, no tech support, electronic check | 3 + 2 + 1 + 1 + 1 = 8 | High | R2 | 12-month contract, 10% off |
| One year, 8 months, fibre, no tech support, credit card | 0 + 2 + 1 + 1 + 0 = 4 | Medium | R3 | 6 months free tech support |
| Month-to-month, 30 months, DSL, has tech support, bank transfer | 3 + 0 + 0 + 0 + 0 = 3 | Medium | R5 | Price fixed on a one-year contract |
| Two year, 3 months, fibre, no tech support, electronic check | 0 + 2 + 1 + 1 + 1 = 5 | High | R1 | No offer |
