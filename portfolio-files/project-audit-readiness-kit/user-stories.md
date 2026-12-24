# User stories: project audit-readiness kit

Priority uses MoSCoW (Must, Should, Could).

## US-01 One-page weekly status (Must)
As the **project sponsor**, I want a one-page weekly status report with an overall RAG, so that I can see in two minutes whether the project needs my help.

**Acceptance criteria**
- One page, sent every Friday by 4pm
- Overall RAG = the worst of schedule, budget, scope, resources, and risks and issues
- Lists the decisions needed from the steering group

## US-02 Schedule RAG from dates (Must)
As the **PMO analyst**, I want the schedule RAG worked out from milestone dates, so that the colour doesn't depend on who fills it in.

**Acceptance criteria**
- Done once an actual date is entered
- Green when the forecast date is on or before the planned date
- Amber when the forecast is 1 to 14 days late
- Red when the forecast is more than 14 days late, or the forecast date has passed with no actual date

## US-03 One place for updates (Must)
As a **workstream lead**, I want to update my milestones and RAID items in one shared file by Thursday at 12:00, so that I don't have to write a separate email.

**Acceptance criteria**
- Every RAID item has an owner and a due date
- Open items past their due date show "Overdue"
- A Last updated date on each row

## US-04 Risks scored the same way (Should)
As the **project manager**, I want every risk scored the same way, so that we compare like with like.

**Acceptance criteria**
- Score = impact × likelihood, where H = 3, M = 2 and L = 1
- Only risks get a score, not assumptions, issues or dependencies
- Risks scoring 6 or more are highlighted

## US-05 Decisions on record (Should)
As a **steering group member**, I want every change request and decision recorded with who decided and when, so that nobody has to rely on memory later.

**Acceptance criteria**
- Each change request has an ID, description, impact, decision, decision maker and date
- The status report lists the decisions still needed

## US-06 Audit evidence in one place (Must)
As an **internal auditor**, I want the evidence for each project stage listed in one place with a readiness score, so that I can check the project before go-live, not after.

**Acceptance criteria**
- Each item shows the stage, the evidence needed, where it's filed, the owner and its status (Filed, Missing or Not due)
- Readiness = items filed ÷ items due (Filed plus Missing)
- Green from 90%, Amber from 75%, Red under 75%

## US-07 Budget RAG from spend (Could)
As the **finance business partner**, I want the budget RAG worked out from spend against plan, so that overspend is flagged early.

**Acceptance criteria**
- Variance = actual spend to date − planned spend to date
- Green when spend is at or under plan
- Amber when it's up to 10% over, Red when it's more than 10% over
