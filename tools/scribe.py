#!/usr/bin/env python3
"""Transcribe one audio file with ElevenLabs Scribe and save word timestamps.
usage: python3 tools/scribe.py <audio> <out.json> [language_code]
env:   ELEVENLABS_API_KEY.  Uses curl (multipart)."""
import os, sys, json, subprocess
a,out=sys.argv[1],sys.argv[2]; lang=sys.argv[3] if len(sys.argv)>3 else 'ben'
key=os.environ.get('ELEVENLABS_API_KEY') or sys.exit('Set ELEVENLABS_API_KEY')
cmd=['curl','-sS','-X','POST','https://api.elevenlabs.io/v1/speech-to-text','-H','xi-api-key: '+key,
     '-F','model_id=scribe_v1','-F','timestamps_granularity=word','-F','language_code='+lang,'-F','file=@'+a]
r=subprocess.run(cmd,capture_output=True,text=True)
j=json.loads(r.stdout)
if 'words' not in j: sys.exit('Scribe error: '+r.stdout[:300])
words=[w for w in j['words'] if w.get('type','word')=='word']
json.dump({'text':j.get('text',''),'words':[{'text':w['text'],'start':w['start'],'end':w['end']} for w in words]},open(out,'w'),ensure_ascii=False,indent=1)
print('words',len(words))
