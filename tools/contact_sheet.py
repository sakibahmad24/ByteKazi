#!/usr/bin/env python3
"""usage: contact_sheet.py <episodeDir>  -> <ep>/prev/sheet_N.jpg (8 previews per sheet, Facebook safe area in yellow).
Claude Code: open these images and CHECK every scene (overlaps, cut-off text, things outside the yellow box)."""
import sys,os,glob,re
from PIL import Image,ImageDraw
ep=sys.argv[1]; pv=f'{ep}/prev'
def key(f):
    n=os.path.basename(f)[1:-4]
    return (-1,0) if n=='c' else (int(re.match(r'\d+',n).group()),n[-1])
files=sorted(glob.glob(f'{pv}/q*.png'),key=key)
def tile(f):
    im=Image.open(f).convert('RGB'); d=ImageDraw.Draw(im); d.rectangle([65,269,1015,1248],outline=(255,255,0),width=3)
    return im.crop((0,230,1080,1260)).resize((360,343))
for k in range(0,len(files),8):
    ch=files[k:k+8]; W=Image.new('RGB',(360*4,343*2))
    for i,f in enumerate(ch): W.paste(tile(f),((i%4)*360,(i//4)*343))
    W.save(f'{pv}/sheet_{k//8}.jpg'); print('wrote',f'{pv}/sheet_{k//8}.jpg',[os.path.basename(x) for x in ch])
