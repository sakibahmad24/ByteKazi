#!/usr/bin/env python3
"""Generate per-scene voiceover + exact character timings from ElevenLabs.
usage: python3 tools/tts_elevenlabs.py episodes/<slug>
env:   ELEVENLABS_API_KEY (required), ELEVENLABS_VOICE_ID (or script.json audio.voice_id)
Writes <ep>/audio/sceneN.mp3 and <ep>/audio/sceneN.align.json (ElevenLabs 'alignment' for the ORIGINAL text).
Skips scenes whose mp3+align already exist (delete them to regenerate). Uses only the standard library."""
import os, sys, json, base64, urllib.request, urllib.error, time
ep=sys.argv[1].rstrip('/'); S=json.load(open(f'{ep}/script.json'))
A=S.get('audio',{})
key=os.environ.get('ELEVENLABS_API_KEY'); voice=os.environ.get('ELEVENLABS_VOICE_ID') or A.get('voice_id')
model=A.get('model_id','eleven_multilingual_v2')
vs=A.get('voice_settings')
os.makedirs(f'{ep}/audio',exist_ok=True)
for i,sc in enumerate(S['scenes'],1):
    mp3=f'{ep}/audio/scene{i}.mp3'; al=f'{ep}/audio/scene{i}.align.json'
    if os.path.exists(mp3) and os.path.exists(al): print('skip scene',i); continue
    if not key or not voice: sys.exit('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID (or audio.voice_id in script.json)')
    body={'text':sc['text'],'model_id':model}
    if vs: body['voice_settings']=vs
    req=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps',
        data=json.dumps(body).encode(),headers={'xi-api-key':key,'Content-Type':'application/json'},method='POST')
    for attempt in range(3):
        try:
            r=json.load(urllib.request.urlopen(req,timeout=180)); break
        except urllib.error.HTTPError as e:
            msg=e.read().decode()[:300]
            if e.code in (429,500,502,503) and attempt<2: time.sleep(4*(attempt+1)); continue
            sys.exit(f'scene {i}: HTTP {e.code} {msg}')
    open(mp3,'wb').write(base64.b64decode(r['audio_base64']))
    json.dump(r['alignment'],open(al,'w'),ensure_ascii=False)
    print('scene',i,'ok',len(sc['text']),'chars')
