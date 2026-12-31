// Original vector landscapes, drawn for Captain’s Suite. No external resources.
const navy='#113757',sea='#147e9a',foam='#8cdad1',white='#fff4db',sand='#f4bf79',rust='#c55e40',pine='#195656'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(fill,d)=>`<path fill="${fill}" d="${d}"/>`
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
const tree=(x,y,s)=>group(x,y,s,rect(-3,-74,6,74,navy)+path(pine,'M0 -123Q42 -30 0 -24Q-40 -30 0 -123')+path('#448e79','M0 -121Q-5 -80 0 -25Q-39 -35 0 -121'))
const temple=(x,y,s,n)=>group(x,y,s,rect(0,0,180,8,white)+rect(7,-73,166,73,rust)+repeat(n,i=>rect(10+i*148/(n-1),-70,12,70,white)+rect(18+i*148/(n-1),-70,4,70,sand))+rect(2,-80,176,12,white)+path(sand,'M0 -80L90 -110L180 -80Z')+path(rust,'M28 -84L90 -104L152 -84Z'))
const houses=repeat(15,i=>group(i*41,190,1,rect(0,-38-i*13%36,42,90,[sand,white,'#e68d60'][i%3])+rect(10,-29,8,17,navy)+rect(24,-29,8,17,navy)))
const water=rect(0,170,600,160,sea)+path('#2da9b3','M0 222Q200 164 600 218V340H0')+repeat(32,i=>rect(i*113%580,181+i*31%114,12+i%7*6,2,foam))
const sail=(x,y,s)=>group(x,y,s,path(white,'M0 0L42 -70V0ZM48 -53L78 0H48Z')+path(navy,'M-6 5H85L73 15H8Z'))
const coast=path(sand,'M0 162Q310 205 100 228Q43 250 600 286V320H0Z')+path(pine,'M0 138Q190 151 226 198L0 182Z')
const grove=repeat(6,i=>tree(50+26*i,174,0.5+i%3*0.16))
const ridge=path(navy,'M0 230L160 176L256 150L402 155L600 217V330H0Z')
const scenes={
 '0502':houses+tree(126,220,1.3)+tree(488,220,1.1)+rect(183,218,234,17,sea)+repeat(5,i=>path(foam,`M${200+45*i} 218q18 -110 36 0q-18 -84 -36 0`)),
 '4185':path(pine,'M0 175H600V320H0')+path(sand,'M312 175L470 320H129Z')+repeat(7,i=>tree(53+i*79,208+i%2*20,1+i%3*0.32)),
 '4183':houses+rect(0,218,600,100,navy)+rect(128,115,330,99,white)+rect(128,187,330,15,sea)+repeat(7,i=>rect(138+i*45,124,39,54,navy))+path(navy,'M245 115L298 73H317L265 115Z'),
 '84':houses+ridge+temple(211,148,1.12,8)+tree(93,200,1.25),
 '6503':rect(129,100,341,127,sand)+rect(108,70,383,67,navy)+repeat(15,i=>rect(123+24*i,80,19,46,sea))+repeat(8,i=>rect(154+i*40,137,19,90,white)),
 '463':rect(91,106,409,118,sand)+repeat(3,j=>repeat(16,i=>rect(101+25*i,118+j*32,10,19,navy)))+temple(237,218,.65,6),
 '72':repeat(3,j=>rect(91+j*49,63+j*48,418-j*98,50,sand)+repeat(9-j*2,i=>path(navy,`M${104+j*49+45*i} ${110+48*j}v-24a14 14 0 0 1 28 0v24Z`)))+path(white,'M0 195Q300 310 600 195V320H0'),
 '677':ridge+temple(325,151,.75,7)+houses+rect(138,138,112,92,white)+circle(194,139,52,rust)+rect(138,139,112,84,white)+rect(181,176,26,47,navy),
 '688':houses+tree(417,225,1.2)+rect(212,124,160,104,white)+circle(290,109,42,rust)+rect(247,109,86,76,sand)+path(rust,'M179 163L292 120L403 163Z')+rect(274,173,35,55,navy),
 '35':temple(234,216,.83,6)+[147,458].map(x=>rect(x,72,13,143,white)+circle(x+6,63,12,sand)).join(''),
 '79':rect(108,81,390,140,white)+rect(119,98,367,110,navy)+repeat(12,i=>rect(123+i*30,104,26,97,sea))+tree(69,219,1.4),
 '80':water+rect(119,109,333,78,navy)+repeat(16,i=>rect(125+20*i,120,14,55,sand))+path(white,'M86 89L506 57L460 86L128 116Z')+repeat(16,i=>rect(125+20*i,198+i%4*6,12,3,sand)),
 alimos:water+coast+sail(329,186,.84)+sail(440,203,.54),
 astir:water+path(sand,'M0 234Q180 237 267 173Q450 134 486 187Q291 191 251 248L0 306Z')+path(pine,'M0 228Q180 228 267 170Q450 124 486 183Q285 176 242 239L0 289Z')+tree(315,168,.64)+tree(342,165,.45)+sail(486,197,.56),
 kavouri:water+coast+grove+sail(407,185,1.3),
 lake:water+path(rust,'M0 32L166 96L240 179L146 199L0 269ZM600 86L463 111L397 170L600 236Z')+path(sand,'M0 33L166 96L83 101L0 195ZM600 86L463 111L588 132Z'),
 schinias:water+coast+grove+tree(119,263,1.97)+tree(68,263,1.6),
 sounio:water+ridge+temple(210,148,1,6)
}
export function postcard(id){
 if(!Object.hasOwn(scenes,id))return null
 const dusk=['80','84','sounio','72'].includes(id)
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dusk?'#5364a1':'#62bbd6'}"/><stop offset="1" stop-color="${dusk?'#ff9866':'#fff2c8'}"/></linearGradient></defs>${rect(0,0,600,320,'url(#sky)')}${circle(dusk?189:420,92,44,'#ffe39a')}${path('#618fa3','M0 153L145 101L235 153L436 118L600 157V320H0Z')}${rect(0,184,600,140,'#e8aa73')}${scenes[id]}</svg>`
}
