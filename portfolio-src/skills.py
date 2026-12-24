"""Skills section. Each skill is tied to the jobs where the CV shows it. Edit here, then run build.py."""
JOBS=[('d','2018 to 2019','Data and QA','Tech Mahindra'),('p','2019 to 2020','Audit and PMO','Tech Mahindra'),('b','2020 to 2021','Business Analyst','Tech Mahindra'),
      ('s','2021 to 2022','BA and Scrum Master','Tech Mahindra'),('c','2022 to 2025','Team Lead','Co-op UK'),('a','2025 to now','Co-founder','ApnaTap')]
# name, proof from the CV, jobs, roles (ba, pa, pm), case study
SKILLS=[
('Requirements','BRDs, FRDs and user stories, from workshops with UK stakeholders for BT to customer needs at ApnaTap','ba','ba pa','store-waste'),
('Process mapping and redesign','A redesigned support process cut tickets from 24 hours to 5. Order-to-service flows for BT','dbs','ba','store-waste'),
('UAT and test cases','Led UAT for BT and turned 30+ feedback points into production changes','db','ba pa pm','store-waste'),
('Stakeholder workshops','Ran workshops with UK stakeholders and worked with UK Product Owners','bs','ba pm',''),
('Change management','Led change adoption for BT, and helped a team move from Waterfall to Agile','bs','ba pm',''),
('Dashboards and KPIs','Power BI across Co-op stores for sales, budget, waste and compliance, with KPI targets and trackers','sc','ba pa','store-waste'),
('Data analysis','SQL analysis and a 75,000-record migration at Tech Mahindra. Membership analysis at Co-op','dc','ba pa','customer-churn'),
('Product ownership','Own pricing, positioning and the roadmap at ApnaTap, after market and competitor research. CSPO certified','a','pa','customer-churn'),
('Executive reporting','Capacity and escalation reports, then live dashboards for sales and operations leadership','psc','pa pm','audit-kit'),
('Agile and Scrum','Scrum Master for a team of 12. CSM certified','s','ba pa pm',''),
('RAID, risk and audit evidence','RAID logs, risk registers and audit files, and compliance controls built into delivery','psc','pm','audit-kit'),
('Team leadership','Led and coached a team of 10 at Co-op','c','pm',''),
]
CASE={'store-waste':'Store waste','customer-churn':'Customer churn','audit-kit':'Audit kit'}
CO={'Tech Mahindra':'','Co-op UK':' class="c"','ApnaTap':' class="a"'}
def html():
    head='<tr><th scope="col">Skill, and the proof</th><th scope="col">Where it was used</th><th scope="col">Case study</th></tr>'
    rows=''
    for n,why,jobs,roles,case in SKILLS:
        by={}
        for k,y,t,co in JOBS:
            if k in jobs: by.setdefault(co,[]).append(t)
        where=''.join(f'<p><b{CO[co]}>{co}</b><span>{", ".join(ts)}</span></p>' for co,ts in by.items())
        link=f'<a href="{case}/" aria-label="{CASE[case]} case study, for {n}">{CASE[case]}</a>' if case else ''
        rows+=f'<tr><th scope="row">{n}<span>{why}</span></th><td class="w">{where}</td><td class="k">{link}</td></tr>\n'
    return f'''<table class="skills"><caption class="sr">Skills, with the employer and role where each was used</caption><thead>{head}</thead><tbody>
{rows}</tbody></table><p class="small">12 skills, each with the employer and the role where it was used.</p>'''
