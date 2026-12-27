# User stories: fibre broadband, from order to working line

Priority uses MoSCoW (Must, Should, Could). Each story links to its requirements and tests in [requirements-pack.xlsx](requirements-pack.xlsx).

## US-01 One order number (Must)
As an **order desk agent**, I want the same order number in every system, so that I can find an order without asking another team.

**Acceptance criteria**
- The number given in CRM shows in order management, provisioning, inventory and billing
- Searching for the number in any system opens that order
- Each status change shows the time, the old and new status, and who made it

Requirements: FR-01, FR-14. Tests: UT-12, UT-20.

## US-02 Check before you promise (Must)
As a **sales agent**, I want the address and product checked while the customer is on the phone, so that I don't promise something we can't deliver.

**Acceptance criteria**
- An address the network company can't match can't go past this step
- Only products available at that address are shown
- Prices come from the catalogue and can't be typed over

Requirements: FR-02, FR-03. Tests: UT-13, UT-14.

## US-03 Only the steps an order needs (Must)
As an **order desk agent**, I want the system to pick the steps from the order type, so that a speed change doesn't wait for an engineer it doesn't need.

**Acceptance criteria**
- New lines use all seven stages
- Adds skip the line order and the visit
- Changes skip the visit
- Disconnections skip the visit, and the activation stage switches the service off

Requirements: FR-04. Tests: UT-10, UT-11.

## US-04 A visit date within two days (Must)
As an **order desk agent**, I want the network company's reference and visit date saved on the order, so that I can answer the customer without sending an email.

**Acceptance criteria**
- The line order is sent once, when the order is accepted
- The reference and visit date fill in from the network company's reply
- With no visit date after two working days, the order goes to the queue

Requirements: FR-05. Tests: UT-15.

## US-05 See stuck orders the same day (Must)
As an **order desk manager**, I want one list of orders past their limit, with the reason and the owner, so that I can deal with them before the customer calls.

**Acceptance criteria**
- An order exactly on its limit is not in the list
- An order one working day past its limit is in the list
- Missed start dates come first, then the most days late
- A late order with no reason shows "Needs a reason"

Requirements: FR-06, FR-07, FR-08. Tests: UT-01, UT-02, UT-03, UT-04, UT-05, UT-06, UT-07.

## US-06 Tell the customer first (Must)
As a **customer**, I want a text whenever my date is set or changes, so that I don't have to phone to find out.

**Acceptance criteria**
- A text goes out when the order is accepted, when the visit date is set or moved, and when the service is live
- A moved date gives the new date in the same text

Requirements: FR-09. Tests: UT-16.

## US-07 Right line, right record (Must)
As a **provisioning engineer**, I want the line ID saved before the order can close, so that the next fault or disconnection uses the right line.

**Acceptance criteria**
- Activation starts only after the visit is marked complete
- The order can't complete while the line ID, product or address is empty
- A disconnection releases the line ID

Requirements: FR-10, FR-11. Tests: UT-17, UT-18.

## US-08 Pay from the day it works (Must)
As a **billing analyst**, I want the bill to start from the live date, so that customers don't pay for a line that isn't on.

**Acceptance criteria**
- The bill start date equals the live date
- A start two days late adds a credit of £12.92
- No credit is added when the customer missed the visit

Requirements: FR-12, FR-13. Tests: UT-08, UT-09, UT-19.
