#!/usr/bin/env python3
"""Build a single self-contained index.html for an episode.
usage: python3 engine/build.py episodes/<slug>
Reads: <ep>/data.json (from tools/make_data.py), <ep>/scenes.js, <ep>/assets/* (embedded as ASSETS.<name>)."""
import base64, os, sys, json, re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ep=sys.argv[1].rstrip('/')
def b64(p): return base64.b64encode(open(p,'rb').read()).decode()
nm=os.path.join(ROOT,'node_modules','@fontsource')
ff=''
for w in (400,600,700):
    ff+="@font-face{font-family:'HS';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(w,b64(f'{nm}/hind-siliguri/files/hind-siliguri-bengali-{w}-normal.woff2'))
for w in (600,800):
    ff+="@font-face{font-family:'INTER';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(w,b64(f'{nm}/inter/files/inter-latin-{w}-normal.woff2'))
data=json.load(open(f'{ep}/data.json'))
L=data.get('layout') or {'scale':.72,'top':372,'height':983}
data['layout']=L
css=open(f'{ROOT}/engine/base.css').read()
V2=data.get('design')=='v2'
if V2: css+=open(f'{ROOT}/engine/design.css').read()
css+=f"\n:root{{--st:{L['top']}px;--sh:{L['height']}px}}\n"
theme=data.get('theme','default'); stars=''
if theme=='night':
    css+=open(f'{ROOT}/themes/night.css').read(); stars='<div class="stars"></div>'
if data.get('brand',True) is False:
    css+="\n#prog,#header,#foot{display:none}\n"
# assets
mt={'png':'image/png','svg':'image/svg+xml','webp':'image/webp','jpg':'image/jpeg','jpeg':'image/jpeg'}
assets={}
ad=f'{ep}/assets'
if os.path.isdir(ad):
    for f in sorted(os.listdir(ad)):
        ext=f.rsplit('.',1)[-1].lower()
        if ext in mt: assets[f.rsplit('.',1)[0]]='data:%s;base64,%s'%(mt[ext],b64(f'{ad}/{f}'))
js_assets='const ASSETS=%s;\n'%json.dumps(assets)
epjs=open(f'{ep}/scenes.js').read()
ds=''
if V2:
    # embed only the Phosphor duotone icons the design system or this episode names
    dsrc=open(f'{ROOT}/engine/design.js').read(); pdir=f'{nm[:-len("@fontsource")]}@phosphor-icons/core/assets/duotone'
    names=set(re.findall(r"['\"]([a-z][a-z0-9-]{0,40})['\"]",epjs+dsrc))
    ph={}
    for n in sorted(names):
        f=f'{pdir}/{n}-duotone.svg'
        if os.path.exists(f): ph[n]=re.sub(r'^<svg[^>]*>|</svg>\s*$','',open(f).read())
    ds='const PH=%s;\n'%json.dumps(ph)+dsrc+'\n'
sc=open(f'{ROOT}/engine/helpers.js').read()+'\n'+open(f'{ROOT}/engine/helpers2.js').read()+'\n'+ds+js_assets+epjs
eng=open(f'{ROOT}/engine/engine.js').read()
badge='<svg width="46" height="46" viewBox="0 0 120 120"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7A7A"/><stop offset="1" stop-color="#FF3B3B"/></linearGradient></defs><rect x="4" y="4" width="112" height="112" rx="28" fill="#161F38" stroke="url(#hg)" stroke-width="6"/><rect x="34" y="30" width="13" height="56" rx="3" fill="#fff"/><rect x="34" y="30" width="26" height="11" rx="3" fill="#fff"/><rect x="34" y="52.5" width="24" height="11" rx="3" fill="#fff"/><rect x="34" y="75" width="26" height="11" rx="3" fill="#fff"/><path d="M62 31 L93 58 L62 85 Z" fill="#22D3EE" stroke="#22D3EE" stroke-width="6" stroke-linejoin="round"/></svg>'
title=(data.get('title') or 'ByteKazi').replace('<','')
html=f'''<!doctype html><html lang="bn"><head><meta charset="utf-8"><title>ByteKazi: {title}</title><style>{ff}{css}</style></head><body class="{'v2' if V2 else ''}">
<div id="stage"><div id="bg">{stars}<div class="orb o1"></div><div class="orb o2"></div><div class="grid"></div></div>
<div id="prog"><i></i></div>
<div id="header">{badge}</div>
<div id="scenes"></div>
<div id="cap"><div class="box"></div></div>
<div id="foot"></div></div>
<script>const DATA={json.dumps(data,ensure_ascii=False)};</script>
<script>{sc}</script>
<script>{eng}</script></body></html>'''
open(f'{ep}/index.html','w').write(html)
print('built',f'{ep}/index.html',len(html)//1024,'KB')
