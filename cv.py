"""Generate the public résumé with ReportLab and Arial on Windows."""
import json
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit

for name, file in [('Body', 'arial'), ('Bold', 'arialbd')]:
    pdfmetrics.registerFont(TTFont(name, f'C:/Windows/Fonts/{file}.ttf'))
translations = json.loads(Path('src/cv.json').read_text(encoding='utf-8-sig'))
w,h = A4

ink, accent, body = '#0B2034','#006778','#314659'

def text(s, size=10.5, font='Body', color=body, space=5):
    global y
    c.setFillColor(color)
    c.setFont(font,size)
    for line in simpleSplit(s,font,size,w-88):
        c.drawString(44,y,line)
        y-=size*1.48
    y-=space

def heading(s):
    global y
    y-=6
    c.setStrokeColor('#BBD6DA')
    c.line(44,y+12,w-44,y+12)
    text(s.upper(),10,'Bold',accent,9)

def page(n):
    global y
    y=h-51
    c.setFillColor(accent)
    c.rect(44,h-28,46,4,fill=1,stroke=0)
    c.setFont('Bold',9)
    c.drawRightString(w-44,29,f'JOÃO JÚNIOR     /     0{n}    {page_of}    02')
    if n==1:
        text('João Júnior',27,'Bold',ink,1)
        text(t['role'],14,'Bold',accent,6)
        text('linkedin.com/in/joao-junior-it     •     github.com/jjunieko',10,'Body',accent,15)
        for x,end,url in [(44,170,'https://www.linkedin.com/in/joao-junior-it/'),(180,310,'https://github.com/jjunieko')]:
            c.linkURL(url,(x,y+24,end,y+40),relative=0)
    else:
        text('João Júnior   /   '+t['heading'],15,'Bold',ink,14)

def entry(j):
    global y
    c.setFillColor(accent)
    c.setFont('Bold',10)
    c.drawRightString(w-44,y,j['period'])
    text(j['company'],13,'Bold',ink,1)
    text(j['role'],10.5,'Bold',accent,3)
    text(j['description'])
    if j.get('detail'):
        text(j['detail'])
    y-=14

def finish():
    print('Bottom margin',y)
    assert y>30
    c.showPage()

for locale, t in translations.items():
    suffix = '' if locale == 'pt' else '-' + locale
    page_of = 'OF' if locale == 'en' else 'DE'
    source = 'career.json' if locale == 'pt' else f'career.{locale}.json'
    jobs = json.loads((Path('src') / source).read_text(encoding='utf-8-sig'))
    c = canvas.Canvas(f'public/joao-junior-cv{suffix}.pdf', pagesize=A4, invariant=True)
    c.setTitle('João Júnior | ' + t['heading'])
    c.setAuthor('João Júnior')
    page(1)
    heading(t['goal'])
    text(t['intro'],11,space=14)
    heading(t['experience'])
    for job in jobs[:3]:
        entry(job)
    heading(t['skills'])
    text(t['stack'])
    text(t['ai'])
    finish()
    page(2)
    heading(t['earlier'])
    for job in jobs[3:]:
        entry(job)
    heading(t['education'])
    text(t['masters'],11,'Bold',ink)
    text(t['ongoing'],space=10)
    text(t['mba'],11,'Bold',ink)
    text(t['dates'],space=10)
    text(t['degree'],11,'Bold',ink)
    text(t['years'])
    finish()
    c.save()
