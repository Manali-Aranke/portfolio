# Project audit-readiness kit

Self-initiated case study. The company and its project are made up.

## At a glance

- **My role:** PMO analyst. I designed the workbook, the RAG rules and the weekly routine, and tested the rules.
- **What I made:** one Excel workbook (status report, milestones, RAID log, change log, audit checklist), 7 user stories and 10 UAT cases
- **Result:** at week 8 the kit flags a one-week slip and two missing pieces of audit evidence, before go-live rather than after

## The problem

On many projects, status updates arrive by email in a different format each week. Risks stay in people's heads. Audit evidence gets chased after go-live, when nobody can find the approvals.

I worked in internal audit and PMO at Tech Mahindra, and this is the kit I wish every project had from day one. It's one Excel workbook that a project manager can pick up and use.

## The example project

Kestrel Logistics, a company of 450 staff, is moving IT support from a shared mailbox to a ticketing tool. The project runs for 13 weeks, from 2 March to 29 May 2026, with a budget of £60,000. The workbook shows the project as it stands at week 8.

## What's in the workbook

[pmo-kit.xlsx](pmo-kit.xlsx) has six sheets:

| Sheet | What it does |
|---|---|
| Read me | Project facts, the report date and the RAG rules |
| Status report | One page for the steering group. The RAG colours fill in from the other sheets |
| Milestones | 10 milestones with planned, forecast and actual dates, and a week-by-week bar chart |
| RAID log | 11 risks, assumptions, issues and dependencies, with risk scores and an overdue flag |
| Change log | Change requests, the decision and who made it |
| Audit checklist | 20 pieces of evidence by project stage, where each is filed, and a readiness score |

## How the RAG rules work

- **Schedule:** Green if a milestone is on time. Amber if it's up to 14 days late. Red if it's more than 14 days late, or the forecast date has passed with no actual date.
- **Budget:** Amber if spend to date is up to 10% over plan. Red if it's more.
- **Risks and issues:** Amber if an open risk scores 6 or more, or a high-impact issue is open. Red if that issue is also overdue.
- **Overall:** the worst of schedule, budget, scope, resources, and risks and issues.
- **Audit readiness:** evidence filed ÷ evidence due. Green from 90%, Amber from 75%.

The colours come from dates and scores, not from someone's opinion. That was the main thing I wanted to fix.

## What week 8 shows

- **Overall: Amber.** UAT sign-off slipped by a week because of a single sign-on defect, so go-live moves from 15 May to 22 May.
- **Budget:** 5.5% over plan to date (Amber).
- **Overdue dependency:** HR hasn't sent the final staff list.
- **Audit readiness: 83% (Amber).** The backout plan and one set of steering group minutes are missing. Both would have been audit findings at go-live.

## Process: before and after

![Before and after process map](process.png)

## Testing

The RAG rules have 10 test cases in [uat-cases.xlsx](uat-cases.xlsx), which change dates and amounts to hit each boundary. The [live page](https://manali-aranke.vercel.app/audit-kit/) runs 10 checks each time it loads, on both sides of every limit.

## Assumptions and limits

- Scope and resources RAG are still set by hand
- A shared Excel file works for a small project. A larger one needs a tool that several people can update at once.

## What I'd do next

- Move the RAID log and milestones to SharePoint lists or JIRA, so several people can update them at once
- Add a resource plan by week
- Build a Power BI page that rolls several projects up into one view

## Files

| File | What it is |
|---|---|
| pmo-kit.xlsx | The kit: status report, milestones, RAID log, change log and audit checklist |
| process.png, process.drawio | Before and after process map |
| user-stories.md | 7 user stories with acceptance criteria |
| uat-cases.xlsx | 10 test cases for the RAG rules |

**Tools:** Excel (formulas, conditional formatting, data validation), draw.io
