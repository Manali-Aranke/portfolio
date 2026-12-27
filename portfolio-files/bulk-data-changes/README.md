# How the bulk change portal works

A telecom provider keeps a record of every customer site, device and circuit. Sometimes hundreds of those records have to change at once. Today a spreadsheet goes round by email, some rows never load, and nobody can say where the request is.

This portal is for the staff who do that work. Four people are involved, and each one signs in to a different page. The goal is a bulk change that is right the first time, approved by the right person, and checked after it loads.

This is a practice project by Manali Aranke. The company, people, sites and orders are all made up, and the postcodes can't exist.

**To try it:** [open the portal](https://manaliaranke.vercel.app/bulk-changes/portal.html). There is nothing to install.

The [case study](https://manaliaranke.vercel.app/bulk-changes/) covers the problem, the decisions and the results.

## One request, from start to finish

- **Requester:** fills in the sheet and fixes the bad rows
- **Account manager:** approves or rejects the change
- **Admin:** gives the request to an analyst
- **Analyst:** loads it and checks every record
- **Requester:** sees the result of every row

### 1. Sign in to your own page (everyone)

**Goal:** Each person sees the work that is theirs, and nothing else.

The portal is for staff at a telecom provider. The requester, the account manager, the admin and the analyst each get a different page. Someone who raises requests can never be an account manager, so nobody can approve their own. This practice version has no passwords, so you can sign in as any of them.

![The sign-in page with a box for each of the four roles and the names of the people in it](screens/start.png)

### 2. See every request in one place (requester)

**Goal:** Nobody has to send an email to ask where a request is.

The list shows the stage of each request, who has it and how many working days have passed. Time spent waiting for approval has its own column, so a slow reply is easy to see.

![My requests, a list of ten requests with the stage, who has each one and the days since it was raised](screens/requests.png)

### 3. Start a request (requester)

**Goal:** One request does one kind of job, so the sheet only asks for what that job needs.

Asha picks the account and what to do: amend, add, cease or reopen records. This one makes the lines faster at two sites.

![The New request form with an account, an action and a short title](screens/new.png)

### 4. Fill in the sheet (requester)

**Goal:** Bad rows are found while the sheet is still open, not days later.

Every row is checked as it is typed. Row 2 says "fast" where a number should be, so it fails and says why. The Send button stays off until each failed row is fixed or set aside. A sheet can also be downloaded, filled in and uploaded.

![The sheet with row 1 ready and row 2 failed, with the reason under the row](screens/sheet.png)

### 5. Keep decisions in one place (account manager)

**Goal:** An account manager opens the portal and knows what to decide.

This page only has the requests waiting for Daniel. Each one shows its first few changes and says who gets it next if Daniel doesn't reply.

![The To approve page with two requests, each with its first changes and a button to decide](screens/inbox.png)

### 6. Approve the change (account manager)

**Goal:** The right person says yes, and knows exactly what they are agreeing to.

Daniel sees the old value and the new value for every record. Rejecting needs a reason, which goes back to Asha.

![Two records with the old and new speed, and buttons to approve or reject](screens/approve.png)

### 7. Look after the whole queue (admin)

**Goal:** Late or stuck requests stand out before a customer has to ask.

Omar sees how many requests are open, waiting or late. Under "Needs you" are the ones that can't move until the admin does something.

![The admin dashboard with four totals and a list of requests that need the admin](screens/dashboard.png)

### 8. Give it to an analyst (admin)

**Goal:** Every request has one name on it, and the work is shared fairly.

The portal suggests the analyst with the least open work. The admin can pick someone else, or move the request later.

![A request waiting for an analyst, with Noor Ellis suggested](screens/assign.png)

### 9. See what can load now (analyst)

**Goal:** The analyst starts with the request that is ready and most urgent.

Kit's page shows how many rows can load, what is holding the others up and how many days are left.

![My work, with two requests, the rows ready or held in each and the days left](screens/queue.png)

### 10. Load the rows (analyst)

**Goal:** Nothing loads on old information.

The rows are checked again when Noor opens the request, because records and orders can change while it waits for approval. Only approved rows that still pass can load.

![Two rows ready to load, with a Load and read back button](screens/load.png)

### 11. Check what really changed (analyst)

**Goal:** "Loaded" always means the record has changed.

After the load, the portal reads each record back and compares it with the sheet. Here the second save got lost, so the row says Not confirmed. Noor can load it again or ask to undo the whole load.

![One row loaded and one row not confirmed, because the record still shows the old speed](screens/readback.png)

### 12. See the result (requester)

**Goal:** The requester gets an answer for every row, and there is a record of who did what.

Both lines now show the new speed. The history lists each step with the person and the time.

![The finished request with both rows loaded and the full history](screens/done.png)

## When something goes wrong

### A value looks wrong but is right (admin)

**Goal:** Unusual but correct values can get through, with two people agreeing.

This serial number really has a space in it. Asha gives a reason, the admin agrees, and the account manager still has to approve the change. Only postcode and serial number formats can be skipped.

![A request to skip a format check, with the reason and the buttons to agree or say no](screens/skip.png)

### Nobody answers (admin)

**Goal:** A request never gets stuck with someone who is away.

After 1 working day the request moves to the deputy. After 1 more it comes to the admin, who can ask again but can't approve it. The portal never approves anything by itself.

![A request with no reply after two working days, and an Ask again button](screens/chase.png)

### The admin is away (analyst)

**Goal:** Requests keep moving when the admin isn't there.

One analyst is always set as the backup. Here that is Sam Doyle, who gets the admin's dashboard as a second page. The page is only there while Omar is marked as away. The backup can't agree to undo a load they did themselves.

![The dashboard as the backup sees it, with the requests that need the admin](screens/backup.png)

### A site is closing but an order is still open (analyst)

**Goal:** A site is never left half closed.

One circuit has an open order, so the whole site waits. When the order closes, everything on the site loads together.

![Four rows for a closing site, all waiting for the one with an open order](screens/held.png)

### An account has nobody to approve (admin)

**Goal:** Requests can't disappear into a gap in the list.

Fennimarsh Schools has no account manager, so its request stays a draft. Once the admin adds one, it can be sent.

![The list of account managers and deputies, with one account marked No account manager](screens/managers.png)

### A load was a mistake (admin)

**Goal:** A bulk mistake can be put right in one go.

The analyst asks and the admin decides. The old values go back, except on records that have changed since the load.

![A request to undo a load, with buttons to agree or say no](screens/undo.png)

## What this version leaves out

- Real sign-in. There are no passwords, so anyone can pick a name and try each page.
- Emails. The history shows when a request moves on, but nobody gets a message.
- A monthly report. The dashboard shows totals only.
- Approval for taking an extract of another team's account.

## The documents behind it

- [discovery.docx](discovery.docx): the problem, the people, the causes and the business rules
- [business-case.docx](business-case.docx): the options, the cost and what a build is worth
- [requirements.docx](requirements.docx): what the portal must do, with every check and message
- [discovery-pack.xlsx](discovery-pack.xlsx): the sample requests, the interview, the RACI and the risks
- [requirements-pack.xlsx](requirements-pack.xlsx): requirements traced to needs, rules and checks, and the savings model
- [stories-and-tests.xlsx](stories-and-tests.xlsx): user stories, acceptance criteria and test cases, with the results
- [release-and-training.docx](release-and-training.docx): the go-live plan, release notes, training and quick guides
- [discovery.drawio](discovery.drawio): the process now, the new process, the systems and the records
