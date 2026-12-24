"""Builds the static site: wraps each page in the shared header and footer.   python build.py"""
import re,shutil,pathlib,hashlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent)); import skills
SRC=pathlib.Path(__file__).parent; OUT=SRC.parent/'portfolio-site'; URL='https://manali-aranke.vercel.app'
KIT=SRC.parent/'portfolio-files'
for d in ('js',): shutil.copytree(SRC/'static'/d,OUT/d,dirs_exist_ok=True)
for f in (SRC/'static').glob('*.*'): shutil.copy(f,OUT/f.name)
(OUT/'img').mkdir(exist_ok=True); (OUT/'files').mkdir(exist_ok=True)
for a,b in (('store-sales-waste-dashboard','store-waste'),('telecom-churn-case-study','customer-churn'),('project-audit-readiness-kit','audit-kit')):
    shutil.copy(KIT/a/'process.png',OUT/'img'/f'process-{b}.png')
for a,b in (('sales_waste','sales-waste'),('stores','stores'),('products','products')): shutil.copy(KIT/'store-sales-waste-dashboard/data'/f'{a}.csv',OUT/'files'/f'store-{b}.csv')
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
<header class="top"><div class="wrap"><a class="me" href="{r or './'}">Manali Aranke</a><a class="hide" href="{r}#about">About</a><a class="hide" href="{r}#skills">Skills</a><a class="hide" href="{r}#experience">Experience</a><a class="hide" href="{r}#work">Projects</a><a href="#contact">Contact</a><a class="btn" href="{r}files/Manali_Aranke_CV.pdf">CV</a></div></header>
<main id="main"><noscript><p>The charts on this page need JavaScript. The text works without it.</p></noscript>
{body}</main>
<footer class="band plum" id="contact"><div class="wrap"><h2>Get in touch</h2><p>I'm looking for business analyst roles first, and I'm open to product analyst and program manager roles. Email is quickest.</p>
<p class="mail"><a href="mailto:manali.aranke56@gmail.com">manali.aranke56@gmail.com</a></p>
<ul><li><a href="https://www.linkedin.com/in/manaliaranke">LinkedIn</a></li><li><a href="{r}files/Manali_Aranke_CV.pdf">CV (PDF)</a></li></ul></div></footer>
{js}</body></html>
'''
    assert not re.search(r'\[_+\]|TODO|(?<!\d)[6-9]\d{9}(?!\d)|\+91|\+44',html), p
    o=OUT/'index.html' if home else OUT/p.stem/'index.html'; o.parent.mkdir(exist_ok=True); o.write_text(html,encoding='utf-8',newline='\n'); print('built',o.relative_to(OUT))
