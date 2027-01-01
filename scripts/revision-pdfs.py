"""Regenerate static notes after npm run prepare:books. Requires Python Playwright and Chromium."""
import base64, html, json, os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

def read(path):
    return json.loads(Path(path).read_text(encoding="utf8"))

def font(name):
    return base64.b64encode(Path("dist/fonts/"+name+".woff2").read_bytes()).decode()

def h(s):
    return html.escape(str(s))

def pair(x):
    return '<div lang="hi">'+h(x['hi'])+'</div><div lang="en">'+h(x['en'])+'</div>'

def box(label, value, kind=""):
    return f'<section class="{kind}"><b>{label}</b>{pair(value)}</section>'

def qa(q):
    return box("अभ्यास  /  TRY IT",q["question"],"question")+box("उत्तर  /  ANSWER",q["answer"],"answer")

def first(x):
    return {lang:re.split(r'(?<=[।!?])\s+|(?<=\.)\s+(?=[A-Z])',v)[0] for lang,v in x.items() if lang in ('en','hi')}

books={s:[] for s in ["kg1","kg2",*map(str,range(1,13))]}
subjects={"Science":"विज्ञान","Maths":"गणित","Social Science":"सामाजिक विज्ञान","English":"अंग्रेज़ी","Art":"कला","Hindi":"हिंदी","Sanskrit":"संस्कृत","EVS":"पर्यावरण अध्ययन","Physics":"भौतिक विज्ञान","Chemistry":"रसायन विज्ञान","Biology":"जीव विज्ञान"}
def add(grade,subject,title,content):
    books[grade].append((dict(subject=subject,title=title), content))

for grade,slug in [('kg1','lkg'),('kg2','ukg')]:
    for group in read(f'dist/early/data/{slug}.json')['subjects']:
        for lesson in group['lessons']:
            cards=''.join('<div><strong>'+h(c['symbol'])+'</strong>'+pair(c['label'])+'</div>' for c in lesson['cards'])
            q=lesson['quiz'][0] if 'quiz' in lesson else dict(question=lesson['notes'][1]['title'],options=[lesson['notes'][1]['body']],correct=0)
            answer=q['options'][q['correct']]
            add(grade,group['title']['en'],lesson['title'],
                box('आज का लक्ष्य  /  GOAL',lesson['goal'])+'<div class="cards">'+cards+'</div>'+
                box('साथ मिलकर करें  /  TOGETHER',lesson['notes'][0]['body'])+
                qa(dict(question=q['question'],answer=answer)))

for row in Path("scripts/primary-notes.txt").read_text(encoding="utf8").splitlines():
    grade,subject,*fields=row.split('|')
    title,idea,example,question,answer=[dict(hi=a,en=b) for a,b in zip(fields[::2],fields[1::2])]
    add(grade,subject,title,box("याद रखें  /  KEY IDEA",idea,"key")+box("उदाहरण  /  EXAMPLE",example)+qa(dict(question=question,answer=answer)))

glossary=read("app/learn/science/definitions.json")
for entry in read("app/catalog.json"):
    grade=str(entry["grade"])
    subject=entry["subject"]
    if subject=="Science" and grade in ("11","12"):
        subject=entry['unit'].title()
    data=read("dist/"+entry['file'].removeprefix('/books/'))
    c=next(x for x in data['chapters'] if str(x['id'])==entry['id']) if 'chapters' in data else data
    notes=c['notes']
    def point(n):
        return glossary.get(n['title']['en']) or first(n.get('body') or n['paragraphs'][0])
    content=box("मुख्य विचार  /  KEY IDEA",point(notes[0]),"key")
    if c.get('summary'):
        content+='<ol>'+''.join('<li>'+pair(x)+'</li>' for x in c['summary'])+'</ol>'
        if c.get('formulas'):
            f=c['formulas'][0]
            content+=box(h(f['expression']),f['meaning'])
    else:
        for n in notes[1:4]:
            content+=box(h(n['title']['hi'])+'  /  '+h(n['title']['en']),point(n))
    q=(c.get('written') or c.get('shortAnswers') or [notes[0].get('inTextQuestion') or notes[0]])[0]
    # Original applications of alloy and mirror questions in the Class 10 reference.
    if grade=="10" and c["id"]=="metals":
        q=dict(question=dict(en="Two copper alloys look different. Which added metal makes brass and which makes bronze? Give one use of each.",hi="ताँबे में कौन सी धातु मिलाने से पीतल और कौन सी मिलाने से काँसा बनता है? दोनों का एक उपयोग लिखिए।"),answer=dict(en="An alloy combines a metal with one or more other elements. Copper with zinc makes brass, used in taps. Copper with tin makes traditional bronze, used in statues.",hi="मिश्रधातु में एक धातु के साथ अन्य तत्व मिले होते हैं। ताँबा और जस्ता मिलाकर पीतल बनता है, जिससे नल बनाए जाते हैं। ताँबा और टिन मिलाकर पारंपरिक काँसा बनता है, जिसका उपयोग मूर्तियों में होता है।"))
    if grade=="10" and c["id"]=="light":
        q=dict(question=dict(en="A dentist needs a larger upright image of a tooth. A driver wants a wide view behind the car. Which mirror suits each task?",hi="दंत चिकित्सक को दाँत का बड़ा और सीधा प्रतिबिंब चाहिए। चालक को पीछे का अधिक क्षेत्र देखना है। दोनों के लिए कौन से दर्पण सही हैं?"),answer=dict(en="A concave mirror magnifies a tooth placed between its pole and focus. A convex mirror gives the driver smaller upright images over a wider field of view.",hi="अवतल दर्पण के ध्रुव और फोकस के बीच रखा दाँत सीधा और बड़ा दिखता है। उत्तल दर्पण छोटे और सीधे प्रतिबिंब बनाकर चालक को अधिक क्षेत्र दिखाता है।"))
    add(grade,subject,c['title'],content+qa(q))

# Use the same local, OFL-licensed handwriting for Latin and Devanagari.
css=""
for weight in [400,700]:
    for script in ["latin","devanagari"]:
        file=Path(f"public/handwriting/kalam-{script}-{weight}-normal.woff2")
        data=base64.b64encode(file.read_bytes()).decode()
        ranges="unicode-range:U+0900-097F,U+200C-200D,U+20B9;" if script=="devanagari" else ""
        css+=f"@font-face{{font-family:Kalam;src:url(data:font/woff2;base64,{data});font-weight:{weight};{ranges}}}"
css+="""
@font-face{font-family:math;src:url(data:font/woff2;base64,INTERDATA)}
@font-face{font-family:hindi;src:url(data:font/woff2;base64,HINDIDATA);unicode-range:U+0900-097F}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;color:#173e92;font-family:Kalam,math,hindi,sans-serif}
article{width:210mm;height:296.7mm;break-after:page;position:relative;background:#fffef9;padding-top:1px}
article:last-child{break-after:auto}
article:after{content:"";position:absolute;top:0;bottom:0;left:16mm;width:3px;border-inline:1px solid #edacac}
header,footer{display:flex;align-items:center;justify-content:space-between;color:#87524e;font-size:18px;padding:0 11mm 0 21mm}
header{height:18mm;border-bottom:2px solid #e9a1a1}
header strong{color:#243566;font-size:22px}
header span,header em{color:#af2e38}
header em{font-style:normal;font-weight:700}
footer{position:absolute;bottom:0;width:100%;height:14mm;border-top:1px solid #d99a9a;font-size:16px}
main{--rule:1.48em;font-size:23px;line-height:var(--rule);padding:0 10mm 0 21mm;position:relative;overflow-wrap:anywhere}
.rules{position:absolute;left:0;top:18mm;width:100%;height:263mm;overflow:hidden}.rules i{display:block;border-bottom:1px solid #cddfec}
main>*{position:relative}
h1{font-size:1em;margin:0;padding-top:calc(var(--rule)*.5);padding-bottom:calc(var(--rule)*.5);line-height:1.48em;color:#a32735}
h1 div[lang=hi]{font-size:1.25em;line-height:1.184em}
h1 div[lang=en]{font-size:1.12em;line-height:1.32143em;color:#152d6c;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px}
section{margin:0;padding:0 0 var(--rule)}
section:last-child{padding:0}
b{display:inline;color:#a02732;padding:0 .28em;background:linear-gradient(177deg,transparent 17%,#ffec89 18% 78%,transparent 79%);box-decoration-break:clone}
div[lang=en]{color:#254a95}
.question b{background:linear-gradient(177deg,transparent 17%,#ffcfbf 18% 78%,transparent 79%)}
.answer b{color:#085b4e;background:linear-gradient(177deg,transparent 17%,#baf0cf 18% 78%,transparent 79%)}
.answer div{color:#095a51}
ol{margin:0;padding:0 0 var(--rule) 1.3em}
li{padding-left:.15em}
li::marker{color:#b5303c;font-weight:bold}
.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0 0 .55em}
.cards>div{padding:.16em;background:#fffbed;text-align:center;border:1px dashed #c39e66;border-radius:9px}
.cards strong{display:block;font-size:1.2em;color:#a02b36}
"""
css=css.replace("INTERDATA",font("inter")).replace("HINDIDATA",font("noto-devanagari"))
index=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROME") or None,args=["--no-sandbox","--disable-gpu","--no-zygote","--disable-dev-shm-usage"])
    page=browser.new_page()
    for grade,items in books.items():
        if os.getenv("ONLY_GRADE") and grade!=os.environ["ONLY_GRADE"]:
            continue
        name={"kg1":"KG-1","kg2":"KG-2"}.get(grade, "Class "+grade)
        pages=[]
        for number,(meta,content) in enumerate(items,1):
            sub=meta["subject"]
            pages.append(f"""<article><div class="rules"></div><header><strong>Vigyan<span>Darshan</span></strong><em>{name} &nbsp; / &nbsp; {h(sub)}</em></header>
            <main><h1>{pair(meta['title'])}</h1>{content}</main>
            <footer>Revision Notes &nbsp; / &nbsp; पुनरावृत्ति <span>{name} &nbsp; · &nbsp; {number:02} / {len(items):02}</span></footer></article>""")
        page.set_content('<!doctype html><meta charset="utf-8"><style>'+css+'</style>'+''.join(pages))
        sizes=page.evaluate("""async()=>{await document.fonts.ready;
          if(!document.fonts.check("20px Kalam","Notes हिंदी"))throw Error("Missing Kalam");
          return Array.from(document.querySelectorAll('main'),m=>{
          let size=23;const limit=m.nextElementSibling.offsetTop-12;
          while(m.offsetTop+m.offsetHeight>limit && size>9){size-=.25;m.style.fontSize=size+'px'}
          if(m.offsetTop+m.offsetHeight>limit)throw Error(m.innerText.slice(0,60));
          const lines=m.parentNode.querySelector(".rules")
          const step=parseFloat(getComputedStyle(m).lineHeight);
          const cards=m.querySelector(".cards");
          const offset=cards?(cards.offsetHeight+parseFloat(getComputedStyle(cards).marginBottom))%step:0;
          for(let y=step;y<lines.offsetHeight-step*.1;y+=step){
            const rule=document.createElement("i")
            rule.style.height=(step+(cards&&y>cards.offsetTop+cards.offsetHeight&&y-step<=cards.offsetTop+cards.offsetHeight?offset:0))+"px"
            lines.append(rule)
          }
          return size
        })}""")
        path=Path(f'public/notes/{grade}.pdf')
        page.pdf(path=str(path),prefer_css_page_size=True,print_background=True)
        print(grade,len(items),min(sizes),path.stat().st_size,flush=True)
        index.append(dict(grade=grade,topics=[m for m,_ in items]))
    browser.close()
if not os.getenv('ONLY_GRADE'):
    Path('app/notes/index.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
