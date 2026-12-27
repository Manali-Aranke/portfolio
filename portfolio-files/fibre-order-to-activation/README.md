# Fibre broadband: from order to working line

Self-initiated case study. The company, the orders and the time limits are made up.

## At a glance

- **My role:** Business analyst. I mapped the process, wrote the requirements, stories and rules, and tested the queue.
- **What I made:** process maps (now and new), a BRD and FRD, 14 functional requirements, 8 user stories, a traceability matrix, 20 UAT cases and a stuck-orders list with live formulas
- **Result:** on a sample of 24 open orders, the queue finds 10 past their limit. Four of them are at the same step, where the line is ordered but there's no visit date.

## The problem

A broadband provider sells fibre lines but doesn't own the network. Another company fits the line. Each order passes through five teams, and each team keeps its own record. When an order stops, nobody notices until the customer phones. By then the start date has often gone and the bill may already have started.

I redesigned order-to-service processes at Tech Mahindra on BT accounts, so I know this kind of handover. Nothing here comes from BT or any other client.

## What changes

- The order keeps one number and one status in every system
- Every stage has a time limit and an owner
- An order past its limit goes to a queue, with a reason and the team that has to fix it
- The bill starts on the day the line works

## Process: now

![Process now](process-before.png)

## Process: new

![New process](process-after.png)

## Systems

![Systems](systems.png)

BSS covers what the customer buys and pays for. OSS covers what makes the line work. Each stage is matched to a process in TM Forum's eTOM and to a TM Forum Open API, in the Stages sheet of the workbook.

## The rules that matter most

- **Late:** more working days in a stage than its limit. Exactly on the limit is on time.
- **Visit:** late once the visit date has passed and the visit isn't marked complete.
- **Missed start:** the promised date has passed and the service isn't live.
- **Credit:** £6.46 for each day the start is late, from Ofcom's automatic compensation scheme. No credit if the customer missed the visit.

## What's in the workbook

[requirements-pack.xlsx](requirements-pack.xlsx) has eight sheets:

| Sheet | What it does |
|---|---|
| Read me | What each sheet is for, the report date and the daily credit |
| Stuck orders | 24 open orders. Days late, owner and credit are formulas |
| Stages | 7 stages with system, owner, limit, order status, eTOM process and Open API |
| Requirements | 14 functional and 5 non-functional requirements |
| Traceability | Each requirement linked to its need, map step, story and tests |
| UAT | 20 test cases |
| Rules | 9 business rules and 7 reason codes |
| Order types | What a new line, move, add, change and disconnection each need |

## Testing

11 of the 20 test cases check the rules on the stuck-orders screen, and all 11 pass. The other 9 need live CRM, provisioning and billing systems, so they're written but not run.

## Assumptions and limits

- The time limits are my judgement. Real ones should come from past orders and be agreed with each team.
- Public holidays aren't in the sample dates, so the formulas only skip weekends.
- eTOM process names are from release 17. Newer releases rename some of them.
- Switching from another provider isn't covered. It has its own process, One Touch Switch.

## What I would change

Set the limits from real order history, then check after a month which reason comes up most.

## Files

| File | What it is |
|---|---|
| brd-frd.docx | Business and functional requirements |
| requirements-pack.xlsx | Requirements, traceability, UAT and the stuck-orders list |
| user-stories.md | 8 user stories with acceptance criteria |
| process.drawio | Editable maps, systems diagram and screen sketch |
| process-before.png, process-after.png, systems.png, screen-wireframe.png | The same four as pictures |

**Tools:** draw.io, Excel, Word

**Source for the credit amount:** [Ofcom, Automatic compensation: what you need to know](https://www.ofcom.org.uk/phones-and-broadband/service-quality/automatic-compensation-need-know), page updated 2 December 2026
