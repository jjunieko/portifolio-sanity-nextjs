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
jobs = json.loads(Path('src/career.json').read_text(encoding='utf-8-sig'))
w,h = A4
c = canvas.Canvas('public/joao-junior-cv.pdf', pagesize=A4, invariant=True)
c.setTitle('João Júnior | Engenharia de software e IA')
c.setAuthor('João Júnior')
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
    c.drawRightString(w-44,29,f'JOÃO JÚNIOR     /     0{n}    DE    02')
    if n==1:
        text('João Júnior',27,'Bold',ink,1)
        text('Engenheiro de software sênior   /   Inteligência artificial',14,'Bold',accent,6)
        text('linkedin.com/in/joao-junior-it     •     github.com/jjunieko',10,'Body',accent,15)
        for x,end,url in [(44,170,'https://www.linkedin.com/in/joao-junior-it/'),(180,310,'https://github.com/jjunieko')]:
            c.linkURL(url,(x,y+24,end,y+40),relative=0)
    else:
        text('João Júnior   /   Engenharia de software e IA',15,'Bold',ink,14)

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

page(1)
heading('Objetivo  /  Tech Lead ou Staff Engineer em software e IA')
text('Tenho mais de oito anos de experiência em engenharia de software. Conduzo decisões de arquitetura com equipes de produto e tecnologia, da integração com sistemas legados à operação em produção. Na área financeira, combino microsserviços, mensageria e IA para automatizar processos e melhorar a confiabilidade de APIs.',11,space=14)
heading('Experiência profissional')
for job in jobs[:3]:
    entry(job)
heading('Competências técnicas')
text('Arquitetura distribuída, APIs REST, Kafka, RabbitMQ, Java, Spring Boot, Python, Node.js, PHP, PostgreSQL, Docker, Kubernetes, AWS, Azure, CI/CD e observabilidade.')
text('IA aplicada, LLMs, agentes, MCP, n8n e RAG. Estudos em fine-tuning, avaliação de agentes com harnesses e defesa cibernética.')
finish()
page(2)
heading('Experiência profissional  /  Consultoria e funções anteriores')
for job in jobs[3:]:
    entry(job)
heading('Formação acadêmica')
text('Educaminas   /   MBAs em Arquitetura de Software e Inteligência Artificial',11,'Bold',ink)
text('Em andamento desde dezembro de 2026, com conclusão prevista para junho de 2027.',space=10)
text('Unyleya   /   MBA em Engenharia de Software',11,'Bold',ink)
text('Novembro de 2021 a setembro de 2022',space=10)
text('Faculdade Fortium   /   Bacharelado em Administração',11,'Bold',ink)
text('2014 a 2018 · Administração Pública')
finish()
c.save()
