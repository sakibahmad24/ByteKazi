// Template: one SCN entry per script scene. See docs/ENGINE_API.md.
SCN[0]={html:`
  ${A('fade',0,'left:0;top:0;width:1080px;height:1920px','<div style="width:1080px;height:1920px"></div>')}
  ${A('up',0.2,'left:0;top:560px;width:1080px;text-align:center;font-size:120px;font-weight:700;color:#fff',DATA.cover.big)}
  ${A('up',0.5,'left:60px;top:800px;width:960px;text-align:center;font-size:56px;font-weight:700;color:#FFD84D',DATA.cover.hook)}
`};
SCN[1]={html:`
  ${A('pop','c0','left:340px;top:140px',I('spark',400,'#22D3EE',1.6))}
  ${A('up','c1','left:90px;top:620px;width:900px;text-align:center;font-size:64px;font-weight:700;color:#fff','মূল কথা')}
`};
SCN[2]={html:`
  ${A('pop','c0','left:340px;top:140px',I('chat',400,'#FF4B4B',1.6))}
`};
