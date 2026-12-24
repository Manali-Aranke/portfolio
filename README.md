# Manali Aranke

AI Business Analyst and Process Consultant. 7+ years of business analysis, process redesign and executive reporting in telecom and retail across India and the UK.

This repository holds my portfolio site and the working files behind its three case studies.

**Live site:** https://manali-aranke.vercel.app

## Case studies

| Case study | Role | The question it answers | Working files |
|---|---|---|---|
| [One store wastes twice as much food as the rest](https://manali-aranke.vercel.app/store-waste/) | Business analyst | Which stores and product lines waste the most, and what should a store manager see on a Monday? | [store-sales-waste-dashboard](portfolio-files/store-sales-waste-dashboard) |
| [Which customers should a retention team call first?](https://manali-aranke.vercel.app/customer-churn/) | Product analyst | Who is most likely to leave, and what one offer should the team make? | [telecom-churn-case-study](portfolio-files/telecom-churn-case-study) |
| [A project status that nobody can argue with](https://manali-aranke.vercel.app/audit-kit/) | Program manager | How can every status colour come from a date, an amount or a count? | [project-audit-readiness-kit](portfolio-files/project-audit-readiness-kit) |

Each case study has a before and after process map, user stories with acceptance criteria, and test cases. The live pages run their checks in the browser each time they load.

All three are self-initiated. No employer or client data is used.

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
- CV: https://manali-aranke.vercel.app/files/Manali_Aranke_CV.pdf
