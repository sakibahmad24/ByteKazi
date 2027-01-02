#!/usr/bin/env python3
"""Turn script.json + audio into <ep>/voiceover.mp3 and <ep>/data.json (timings for the engine).

usage: python3 tools/make_data.py episodes/<slug> [--mode tts|scenes|words]

modes (default: script.json audio.mode, else 'tts'):
  tts    audio/sceneN.mp3 + audio/sceneN.align.json from tools/tts_elevenlabs.py  (exact caption timing)
  scenes audio/sceneN.mp3 made by a human in ElevenLabs, no alignment            (captions snapped to pauses, approximate)
  words  audio/full.mp3 (+ audio/words.json from tools/scribe.py)                (word-level, one audio file)

script.json:
 { "slug","title","layout":"ui"|"story","theme":"default"|"night","brand":true,"cover":true,
   "audio":{"mode":"tts","voice_id":"...","model_id":"eleven_multilingual_v2"},
   "scenes":[{"text":"full spoken text","chunks":["caption chunk 1","caption chunk 2"]}] }
chunks must be consecutive pieces of "text" (same words/order). Missing chunks are auto-made."""
import os, sys, json, re, subprocess, functools, difflib
ep=sys.argv[1].rstrip('/'); S=json.load(open(f'{ep}/script.json'))
mode=S.get('audio',{}).get('mode','tts')
if '--mode' in sys.argv: mode=sys.argv[sys.argv.index('--mode')+1]
GAP=0.28; TAIL=0.8
has_cover=S.get('cover',S.get('layout','ui')!='story'); COVER=2.4 if has_cover else 0.0
LAYOUTS={'ui':{'scale':.72,'top':372,'height':983},'story':{'scale':1,'top':275,'height':800},'v2':{'scale':1,'top':340,'height':730}}
def sh(*a): return subprocess.run(a,capture_output=True,text=True)
def dur(f): return float(sh('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f).stdout.strip())
def nows(s): return re.sub(r'\s+','',s)
def auto_chunks(text,maxc=34):
    parts=re.findall(r'[^।?!,]+[।?!,]?',text); out=[];cur=''
    for p in parts:
        p=p.strip()
        if not p: continue
        if cur and len(cur)+len(p)+1>maxc: out.append(cur); cur=p
        else: cur=(cur+' '+p).strip()
        if re.search(r'[।?!]$',p): out.append(cur); cur=''
    if cur: out.append(cur)
    return out
for sc in S['scenes']:
    if not sc.get('chunks'): sc['chunks']=auto_chunks(sc['text'])
    # a chunk is either a string (shown = spoken) or {"say": text as spoken/in TTS script, "show": caption text e.g. with Latin brand names}
    sc['_say']=[c['say'] if isinstance(c,dict) else c for c in sc['chunks']]
    sc['_show']=[c.get('show',c['say']) if isinstance(c,dict) else c for c in sc['chunks']]
    if nows(''.join(sc['_say']))!=nows(sc['text']):
        print('WARNING: chunks do not add up to text for scene:',sc['text'][:40],file=sys.stderr)
def sentences(caps):
    sents=[];cur=[]
    for c in caps:
        cur.append(c)
        if re.search(r'[।?!]\s*$',c['text']): sents.append({'start':cur[0]['t0'],'end':cur[-1]['t1']});cur=[]
    if cur: sents.append({'start':cur[0]['t0'],'end':cur[-1]['t1']})
    return sents
def fix_caps(caps,dur_):
    for i,c in enumerate(caps):
        nxt=caps[i+1]['t0'] if i+1<len(caps) else dur_
        c['t1']=max(c['t1'],c['t0']+0.3)
        if nxt-c['t1']<0.35: c['t1']=max(c['t0']+0.2,nxt-0.02)
        c['t0']=round(c['t0'],3);c['t1']=round(c['t1'],3);c['s']=i
    return caps
def silences(f):
    out=sh('ffmpeg','-nostats','-i',f,'-af','silencedetect=n=-33dB:d=0.18','-f','null','-').stderr
    P=[];s=None
    for l in out.splitlines():
        m=re.search(r'silence_(start|end): ([\d.]+)',l)
        if not m: continue
        if m.group(1)=='start': s=float(m.group(2))
        else: P.append([s or 0.0,float(m.group(2))])
    M=[]
    for p in P:
        if M and p[0]-M[-1][1]<0.12: M[-1][1]=p[1]
        else: M.append(p[:])
    return M
def dp_caps(chunks,P,ss,se):
    """place chunks in [ss,se] on a voiced-time axis, snapping boundaries to nearby pauses"""
    m=len(chunks); total=sum(len(nows(c)) for c in chunks); cum=[];a=0
    for c in chunks[:-1]: a+=len(nows(c)); cum.append(a)
    B=len(cum); inner=[p for p in P if p[0]>ss+0.2 and p[1]<se-0.05]
    vox=lambda t:t-sum(max(0,min(t,p[1])-p[0]) for p in inner)
    def unvox(v):
        lo,hi=ss,se
        for _ in range(40):
            mid=(lo+hi)/2
            if vox(mid)<v: lo=mid
            else: hi=mid
        return lo
    v0,v1=vox(ss),vox(se); exp=[unvox(v0+(v1-v0)*cum[i]/max(1,total)) for i in range(B)]
    sent=[bool(re.search(r'[।?!]$',chunks[i].strip())) for i in range(B)]
    @functools.lru_cache(None)
    def f(i,j):
        if i==B: return (0.0,())
        if j==len(inner): return (0.55*(B-i),tuple([None]*(B-i)))
        c,a=f(i+1,j); best=(c+0.55,(None,)+a)
        c,a=f(i,j+1)
        if c<best[0]: best=(c,a)
        p=inner[j]; d=abs((p[0]+p[1])/2-exp[i])
        if d<1.0:
            plen=p[1]-p[0]; cost=d+(1.2*max(0,0.4-plen) if sent[i] else 0.6*max(0,plen-0.4))
            c,a=f(i+1,j+1)
            if cost+c<best[0]: best=(cost+c,(j,)+a)
        return best
    _,asg=f(0,0); te=[None]*B; ts=[None]*B
    for i,j in enumerate(asg):
        if j is not None: te[i]=inner[j][0]+0.05; ts[i]=inner[j][1]-0.08
    known=[(-1,ss)]+[(i,(te[i]+ts[i])/2) for i in range(B) if asg[i] is not None]+[(B,se)]
    for a in range(len(known)-1):
        i0,t0=known[a]; i1,t1=known[a+1]; base=0 if i0<0 else cum[i0]; top=total if i1>=B else cum[i1]
        for i in range(i0+1,i1):
            tt=t0+(cum[i]-base)/max(1,(top-base))*(t1-t0); te[i]=tt; ts[i]=tt
    caps=[]
    for k,c in enumerate(chunks):
        t0=ss if k==0 else ts[k-1]; t1=se+0.1 if k==m-1 else te[k]
        caps.append({'t0':t0,'t1':t1,'text':c})
    return caps
def chunk_spans(text,chunks):
    """char index ranges of each chunk inside text (whitespace-insensitive, sequential)"""
    idx=[i for i,ch in enumerate(text) if not ch.isspace()]; flat=''.join(text[i] for i in idx); pos=0; spans=[]
    for c in chunks:
        q=nows(c); k=flat.find(q,pos)
        if k<0: k=pos
        spans.append((idx[k],idx[min(len(idx)-1,k+len(q)-1)])); pos=k+len(q)
    return spans
os.makedirs(f'{ep}/work',exist_ok=True)
scenes=[]; clips=[]
if mode in ('tts','scenes'):
    for i,sc in enumerate(S['scenes'],1):
        src=f'{ep}/audio/scene{i}.mp3'
        if not os.path.exists(src): sys.exit('missing '+src)
        w=f'{ep}/work/w{i}.wav'; sh('ffmpeg','-y','-loglevel','error','-i',src,'-ar','44100','-ac','2',w); clips.append((w,dur(w)))
    t=COVER
    for i,sc in enumerate(S['scenes'],1):
        w,d=clips[i-1]
        if mode=='tts':
            al=json.load(open(f'{ep}/audio/scene{i}.align.json'))
            st=al['character_start_times_seconds']; en=al['character_end_times_seconds']
            caps=[]
            for c,(a,b) in zip(sc['_show'],chunk_spans(sc['text'],sc['_say'])):
                cap={'t0':st[min(a,len(st)-1)],'t1':en[min(b,len(en)-1)]+0.05,'text':c}
                # exact per-word start times for caption highlight (only when shown words map 1:1 to spoken words)
                spoken=[m.start() for m in re.finditer(r'\S+',sc['text'][a:b+1])]
                if len(spoken)==len(c.split()): cap['w']=[round(st[min(a+p,len(st)-1)],3) for p in spoken]
                caps.append(cap)
            ss,se=caps[0]['t0'],caps[-1]['t1']
        else:
            P=silences(w); ss=P[0][1] if P and P[0][0]<0.05 else 0.0
            se=P[-1][0] if P and P[-1][1]>d-0.05 else d
            caps=dp_caps(sc['_say'],P,ss,se)
            for c,sh_ in zip(caps,sc['_show']): c['text']=sh_
        caps=fix_caps(caps,d)
        scenes.append({'n':i,'start':round(t,3),'dur':round(d,3),'ss':round(ss,3),'se':round(se,3),'caps':caps,'sents':sentences(caps)})
        t+=d+GAP
    # voiceover: cover silence + clips with gaps + tail
    lst=[]; 
    def sil(sec,name):
        f=f'{ep}/work/{name}.wav'; sh('ffmpeg','-y','-loglevel','error','-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-t',str(sec),f); return f
    if COVER>0: lst.append(sil(COVER,'cover'))
    for i,(w,d) in enumerate(clips):
        lst.append(w)
        lst.append(sil(GAP if i<len(clips)-1 else TAIL,'gap%d'%i))
    open(f'{ep}/work/list.txt','w').write(''.join("file '%s'\n"%os.path.abspath(x) for x in lst))
    sh('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{ep}/work/list.txt','-c','copy',f'{ep}/work/raw.wav')
    total=t-GAP+TAIL
else:  # words
    full=f'{ep}/audio/full.mp3'; W=json.load(open(f'{ep}/audio/words.json'))['words']
    norm=lambda s:re.sub(r'[।?!,.\'"“”‘’:;()\-–]','',s).lower().strip()
    sw=[(si,ci,norm(x)) for si,sc in enumerate(S['scenes']) for ci,ch in enumerate(sc['_say']) for x in ch.split() if norm(x)]
    aw=[norm(w['text']) for w in W]
    sm=difflib.SequenceMatcher(None,[x[2] for x in sw],aw,autojunk=False)
    tm=[None]*len(sw)
    for a,b,n in sm.get_matching_blocks():
        for k in range(n): tm[a+k]=(W[b+k]['start'],W[b+k]['end'])
    # interpolate unmatched words between matched neighbours
    for k in range(len(tm)):
        if tm[k] is None:
            l=next((j for j in range(k-1,-1,-1) if tm[j]),None); r=next((j for j in range(k+1,len(tm)) if tm[j]),None)
            if l is None and r is None: sys.exit('no words matched: check language/script text')
            if l is None: tm[k]=(max(0,tm[r][0]-0.3*(r-k)),tm[r][0]-0.3*(r-k)+0.25)
            elif r is None: tm[k]=(tm[l][1]+0.3*(k-l),tm[l][1]+0.3*(k-l)+0.25)
            else:
                f_=(k-l)/(r-l); s_=tm[l][1]+(tm[r][0]-tm[l][1])*f_; tm[k]=(s_,s_+0.25)
    print('matched %.0f%% of script words to Scribe words'%(100*sum(n for _,_,n in sm.get_matching_blocks())/max(1,len(sw))))
    tot=dur(full); shift=COVER
    allcaps=[[] for _ in S['scenes']]
    for si,sc in enumerate(S['scenes']):
        for ci,ch in enumerate(sc['_show']):
            ws=[tm[k] for k,(s2,c2,_) in enumerate(sw) if s2==si and c2==ci]
            if ws: allcaps[si].append({'t0':ws[0][0]+shift,'t1':ws[-1][1]+shift+0.05,'text':ch})
    starts=[caps[0]['t0'] if caps else None for caps in allcaps]
    total=tot+shift
    for i,caps in enumerate(allcaps):
        if not caps: continue
        st=starts[i]
        if i==0 and COVER==0: st=-0.3
        elif i==0: st=COVER
        nxt=next((starts[j] for j in range(i+1,len(starts)) if starts[j] is not None),total)
        rel=[{'t0':c['t0']-st,'t1':c['t1']-st,'text':c['text']} for c in caps]
        d=nxt-st; rel=fix_caps(rel,d)
        scenes.append({'n':i+1,'start':round(st,3),'dur':round(d,3),'ss':0,'se':round(d,3),'caps':rel,'sents':sentences(rel)})
    raw=f'{ep}/work/raw.wav'
    cmd=['ffmpeg','-y','-loglevel','error']
    if COVER>0: cmd+=['-f','lavfi','-t',str(COVER),'-i','anullsrc=r=44100:cl=stereo']
    cmd+=['-i',full]
    if COVER>0: cmd+=['-filter_complex','[0:a][1:a]concat=n=2:v=0:a=1[o]','-map','[o]']
    sh(*cmd,'-ar','44100','-ac','2',raw)
if mode=='words':
    if len(scenes)!=len(S['scenes']): print('WARNING: some scenes had no matched words',file=sys.stderr)
sh('ffmpeg','-y','-loglevel','error','-i',f'{ep}/work/raw.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','44100','-b:a','192k',f'{ep}/voiceover.mp3')
V2=S.get('design')=='v2'
D={'design':S.get('design',''),'cover':COVER,'total':round(total,3),'layout':LAYOUTS['v2'] if V2 else LAYOUTS.get(S.get('layout','ui'),LAYOUTS['ui']),'theme':S.get('theme','night' if S.get('layout')=='story' else 'default'),
   'brand':S.get('brand',S.get('layout','ui')!='story'),'title':S.get('title',''),'scenes':scenes}
json.dump(D,open(f'{ep}/data.json','w'),ensure_ascii=False,indent=1)
print('data.json ok: %d scenes, total %.2fs (mode %s)'%(len(scenes),total,mode))
for s in scenes: print(' scene',s['n'],'start',s['start'],'dur',s['dur'],'caps',len(s['caps']))
