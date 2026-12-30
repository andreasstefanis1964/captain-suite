const languages={el:'Ελληνικά',en:'English',de:'Deutsch'}
const flags={
 el:'<path fill="#1763a4" d="M0 0h27v18H0z"/><path stroke="white" stroke-width="2" d="M0 3h27M0 7h27M0 11h27M0 15h27"/><path fill="#1763a4" d="M0 0h10v10H0z"/><path stroke="white" stroke-width="2" d="M5 0v10M0 5h10"/>',
 en:'<path fill="#163674" d="M0 0h27v18H0z"/><path stroke="white" stroke-width="4" d="M0 0l27 18M0 18L27 0"/><path stroke="#c41e38" stroke-width="1.5" d="M0 0l27 18M0 18L27 0"/><path stroke="white" stroke-width="6" d="M13.5 0v18M0 9h27"/><path stroke="#c41e38" stroke-width="3.5" d="M13.5 0v18M0 9h27"/>',
 de:'<path fill="#151515" d="M0 0h27v6H0z"/><path fill="#d62626" d="M0 6h27v6H0z"/><path fill="#ffce31" d="M0 12h27v6H0z"/>'
}
export function toolbar(lang,path,t,icon){
 const links=Object.entries(languages).map(([l,name])=>`<a href="${path(l)}" lang="${l}" hreflang="${l}" title="${name}" aria-label="${name}" ${lang===l?'aria-current="page"':''}><svg viewBox="0 0 27 18" aria-hidden="true">${flags[l]}</svg></a>`).join('')
 const label=t[4]+' · '+t[5]
 return `<div class="tools"><a class="sky-link" href="#weather" hidden></a><div class="flags">${links}</div><a class="book" href="#book" aria-label="${label}" title="${label}">${icon('calendar')}</a><button class="menu" aria-label="${t[39]}">${icon('menu')}</button></div>`
}
