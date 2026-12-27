# Manali Aranke

AI Business Analyst and Process Consultant. 6+ years of business analysis, process redesign and executive reporting in telecom and retail across India and the UK.

This repository holds my portfolio site and the working files behind its five case studies.

**Live site:** https://manaliaranke.vercel.app

## Case studies

| Case study | Role | The question it answers | Working files |
|---|---|---|---|
| [One store wastes twice as much food as the rest](https://manaliaranke.vercel.app/store-waste/) | Business analyst | Which stores and product lines waste the most, and what should a store manager see on a Monday? | [store-sales-waste-dashboard](portfolio-files/store-sales-waste-dashboard) |
| [Catch the mistake before it loads](https://manaliaranke.vercel.app/bulk-changes/) | Business analyst | How can hundreds of customer records change at once without a mistake turning up days later? | [bulk-data-changes](portfolio-files/bulk-data-changes) |
| [Find the stuck broadband order before the customer calls](https://manaliaranke.vercel.app/fibre-order/) | Business analyst | Which open orders are past their time limit, why, and which team has to fix each one? | [fibre-order-to-activation](portfolio-files/fibre-order-to-activation) |
| [Which customers should a retention team call first?](https://manaliaranke.vercel.app/customer-churn/) | Product analyst | Who is most likely to leave, and what one offer should the team make? | [telecom-churn-case-study](portfolio-files/telecom-churn-case-study) |
| [A project status that nobody can argue with](https://manaliaranke.vercel.app/audit-kit/) | Program manager | How can every status colour come from a date, an amount or a count? | [project-audit-readiness-kit](portfolio-files/project-audit-readiness-kit) |

Each case study has a before and after process map, user stories with acceptance criteria, and test cases. The store, fibre, churn and audit pages run their checks in the browser each time they load. The bulk changes page has a [working portal](https://manaliaranke.vercel.app/bulk-changes/portal.html) to try.

All five are self-initiated. No employer or client data is used.

## Data projects in their own repositories

| Project | What it found | Tools |
|---|---|---|
| [HR attrition dashboard](https://github.com/Manali-Aranke/hr-attrition-dashboard) | In 4 of 5 views, the group with the most leavers did not have the highest rate. | Power BI, DAX, Excel |
| [Food waste in India](https://github.com/Manali-Aranke/food-waste-india) | 2nd in the world by total tonnes, 181st of 189 countries per person. | Excel, Python |
| [Re-check of a 2023 retention report](https://github.com/Manali-Aranke/retention-case-study) | 5 of its 6 facts did not hold up, and its sentiment result rested on 16 reviews. | Python, claim log |
| [House price model](https://github.com/Manali-Aranke/house-price-prediction) | Reported as 99% accurate. It scores 88% on houses it had not seen. | Python, Jupyter, scikit-learn, XGBoost |
| [IPL team rating](https://github.com/Manali-Aranke/ipl-team-rating) | The higher rated team won 641 of 1,227 matches, 52.2%. | Python, pandas |
| [T20 World Cup 2022 shortlists](https://github.com/Manali-Aranke/t20-world-cup-2022-shortlist) | The hitter rule left out the top scorer of the tournament. | Python, Tableau |

## AI agent skills

| Project | What it does | Test result |
|---|---|---|
| [Six skills for business analysis](https://github.com/Manali-Aranke/business-analyst-agent-skills) | Drafts user stories, requirement checks, process reviews, project status, metric checks and agent briefs. A script checks each draft and a person approves it. | 114 of 118 marking points with the skills, 103 without |

## What is in this repository

| Folder | What it holds |
|---|---|
| [portfolio-files](portfolio-files) | Working files for each case study: process maps, user stories, KPI definitions, offer rules, test cases, the Excel kit and the sample data |
| [portfolio-src](portfolio-src) | Source of the site: one HTML file per page, one stylesheet, plain JavaScript for the charts and checks, and a short Python build script |
| [portfolio-site](portfolio-site) | The built site, exactly as it is served |

## Data

- **Store sales and waste:** synthetic. The script that makes it is in [portfolio-files/store-sales-waste-dashboard/data](portfolio-files/store-sales-waste-dashboard/data).
- **Telecom churn:** IBM Telco Customer Churn sample, Apache 2.0 licence. The site uses grouped counts only.
- **Audit-readiness kit:** a made-up company and project.
- **Bulk data changes:** a made-up provider, with made-up people, sites and orders.
- **Fibre broadband orders:** a made-up provider, with made-up orders and time limits. The daily credit for a late start is Ofcom's published rate.
- **Data projects:** each repository has its own data note.
- **AI agent skills:** made-up companies, people and figures.

## How the site is built

The site is plain HTML, CSS and JavaScript, with no framework. `build.py` wraps each page in the shared header and footer and writes the result to `portfolio-site`. It needs Python 3 and nothing else.

```
cd portfolio-src
python build.py
```

Four items in `portfolio-site` are made by other steps and are kept as they are: `data/`, `files/Manali_Aranke_CV.pdf`, `files/audit-readiness-kit.xlsx` and `img/share.png`.

Vercel serves the `portfolio-site` folder and deploys on every commit to `main` that changes it.

## Contact

- Email: manali.aranke56@gmail.com
- LinkedIn: https://www.linkedin.com/in/manaliaranke
- CV: https://manaliaranke.vercel.app/files/Manali_Aranke_CV.pdf
