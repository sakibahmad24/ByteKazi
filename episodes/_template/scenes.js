// Template (design system v2): one SCN entry per script scene. See docs/ENGINE_API.md.
// No placeholder boxes: a component stays invisible until its reveal.
const {C,at,text,glass,orb,mark}=DS;

SCN[0]={html:DS.cover({title:DATA.cover.big,hook:DATA.cover.hook,icon:'sparkle'})};

SCN[1]={html:`
  ${at('spring','c0',390,40,300,300,orb('lightbulb',300,C.gold,.6),'data-loop="float" data-amp="6"')}
  ${text('rise','c1',430,`${mark('মূল কথা','c1+.3')}`,'ds-title')}
`};

SCN[2]={accent:C.cyan,html:`
  ${text('rise','c0',40,'ক্লড ডুয়েট','ds-title')}
  ${at('up','c1',115,220,850,200,glass(`${orb('chat-circle-dots',130,C.cyan,.62)}<div class="ds-body">নিয়ে কথা</div>`,C.cyan,true))}
`};
