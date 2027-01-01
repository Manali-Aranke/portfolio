"""Builds the static site: wraps each page in the shared header and footer.   python build.py"""
import re,shutil,pathlib,hashlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent)); import skills
SRC=pathlib.Path(__file__).parent; OUT=SRC.parent/'portfolio-site'; URL='https://manaliaranke.vercel.app'
KIT=SRC.parent/'portfolio-files'
for d in ('js',): shutil.copytree(SRC/'static'/d,OUT/d,dirs_exist_ok=True)
for f in (SRC/'static').glob('*.*'): shutil.copy(f,OUT/f.name)
(OUT/'img').mkdir(exist_ok=True); (OUT/'files').mkdir(exist_ok=True)
for f in (SRC/'static'/'img').glob('*.*'): shutil.copy(f,OUT/'img'/f.name)
for a,b in (('store-sales-waste-dashboard','store-waste'),('telecom-churn-case-study','customer-churn'),('project-audit-readiness-kit','audit-kit')):
    shutil.copy(KIT/a/'process.png',OUT/'img'/f'process-{b}.png')
for a,b in (('sales_waste','sales-waste'),('stores','stores'),('products','products')): shutil.copy(KIT/'store-sales-waste-dashboard/data'/f'{a}.csv',OUT/'files'/f'store-{b}.csv')
BULK=KIT/'bulk-data-changes'; PAGE=OUT/'bulk-changes'
for f in (BULK/'page-pictures').glob('*.png'): shutil.copy(f,OUT/'img'/f'bulk-{f.name}')
for a in ('process-now','process-new'): shutil.copy(BULK/f'{a}.png',OUT/'img'/f'bulk-{a}.png')
for a in ('discovery.docx','business-case.docx','requirements.docx','requirements-pack.xlsx','stories-and-tests.xlsx','release-and-training.docx'): shutil.copy(BULK/a,OUT/'files'/f'bulk-changes-{a}')
shutil.copytree(BULK/'screens',PAGE/'screens',dirs_exist_ok=True)
for a in ('portal.html','explainer.html'): shutil.copy(BULK/a,PAGE/a)
FIB=KIT/'fibre-order-to-activation'
for a in ('process-before','process-after','systems'): shutil.copy(FIB/f'{a}.png',OUT/'img'/f'fibre-{a}.png')
for a in ('brd-frd.docx','requirements-pack.xlsx'): shutil.copy(FIB/a,OUT/'files'/f'fibre-order-{a}')
v=hashlib.md5(b''.join(p.read_bytes() for p in sorted((SRC/'static').rglob('*')) if p.is_file())).hexdigest()[:8]
for p in sorted((SRC/'pages').glob('*.html')):
    s=p.read_text(encoding='utf-8'); meta=dict(re.findall(r'<!-- (title|desc|js): (.*?) -->',s)); body=re.sub(r'<!-- (title|desc|js): .*? -->\n','',s)
    body=body.replace('{{skills}}',skills.html())
    home=p.stem=='index'; r='' if home else '../'; path='/' if home else f'/{p.stem}/'
    js=''.join(f'<script defer src="{r}js/{j}?v={v}"></script>\n' for j in meta['js'].split(','))
    html=f'''<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{meta['title']}</title><meta name="description" content="{meta['desc']}">
<link rel="canonical" href="{URL}{path}"><meta property="og:type" content="website"><meta property="og:title" content="{meta['title']}"><meta property="og:description" content="{meta['desc']}"><meta property="og:url" content="{URL}{path}"><meta property="og:image" content="{URL}/img/share.png"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#102f27">
<link rel="icon" href="{r}icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}style.css?v={v}"></head>
<body data-root="{r}"><a class="skip" href="#main">Skip to the page</a>
<header class="top"><div class="wrap"><a class="me" href="{r or './'}">Manali Aranke</a><button class="mbtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg></button><nav id="menu" aria-label="Sections"><a href="{r}#about">About</a><a href="{r}#services">Services</a><a href="{r}#experience">Experience</a><a href="{r}#work">Projects</a><a class="wide" href="{r}#education">Education</a><a class="wide" href="{r}#testimonials">Testimonials</a><a href="#contact">Contact</a></nav><a class="btn" href="{r}files/Manali_Aranke_CV.pdf">CV</a></div></header>
<main id="main"><noscript><p>The charts on this page need JavaScript. The text works without it.</p></noscript>
{body}</main>
<footer class="band plum sec" id="contact"><div class="wrap"><h2>Get in touch</h2>
<div class="reach"><ul>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/></svg><div><span>Email</span><a href="mailto:manali.aranke56@gmail.com">manali.aranke56@gmail.com</a></div></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><div><span>LinkedIn</span><a href="https://www.linkedin.com/in/manaliaranke">linkedin.com/in/manaliaranke</a></div></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 0 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg><div><span>Location</span>Nagpur, India. Open to relocating</div></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18v11H3z"/><path d="M9 8V5h6v3"/></svg><div><span>Open to</span>Business Analyst, Product Analyst and Program Manager roles</div></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><div><span>Notice period</span>15 days or less</div></li>
</ul>
<div class="btns"><a class="btn on" href="mailto:manali.aranke56@gmail.com">Email me</a><a class="btn" href="{r}files/Manali_Aranke_CV.pdf">Download CV (PDF)</a></div></div>
<p class="copy">&copy; 2026 Manali Aranke</p></div></footer>
{js}</body></html>
'''
    assert not re.search(r'\[_+\]|TODO|(?<!\d)[6-9]\d{9}(?!\d)|\+91|\+44',html), p
    o=OUT/'index.html' if home else OUT/p.stem/'index.html'; o.parent.mkdir(exist_ok=True); o.write_text(html,encoding='utf-8',newline='\n'); print('built',o.relative_to(OUT))
