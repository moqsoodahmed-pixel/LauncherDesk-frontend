import HeroScene from './scene/HeroScene'
import { useId } from 'react'
import office from '../assets/office-interior.webp'
import smallOffice from '../assets/office-interior-small.webp'
import './TopicArt.css'

export function WorkspacePhoto({ variant }) {
  return <div className={'topic-photo topic-photo--' + variant}>
    <img src={smallOffice} srcSet={smallOffice + ' 800w, ' + office + ' 1600w'}
      sizes="(max-width: 800px) 90vw, 470px" alt="" />
  </div>
}

function Sheet({ kind }) {
  return <>
    <rect x="110" y="45" width="175" height="172" rx="11" fill="#81b5fa" transform="rotate(-12 190 125)"/>
    <rect x="144" y="30" width="168" height="190" rx="10" fill="white" stroke="#bbd7fa"/>
    <path d="M166 58h62" stroke="#10488e" strokeWidth="9"/>
    {[84,105,126,147].map((y,i)=><g key={y}>
      {kind==='filing' && <path d={'M165 '+y+'l4 4 7-9'} stroke="#087e75" strokeWidth="4" fill="none"/>}
      <path d={'M185 '+y+'h'+(i%2?75:104)} stroke="#c6daf3" strokeWidth="6"/>
    </g>)}
    {kind==='agreement' && <>
      <path d="M165 191q48-65 18 2t29-11q-4 18 32 1" stroke="#0753ad" strokeWidth="3" fill="none"/>
      <g transform="translate(344 73) rotate(37)"><rect width="18" height="119" rx="6" fill="#113769"/><path d="M0 110h18l-9 27z" fill="#d9983f"/><path d="M0 22h18" stroke="#ffdb94" strokeWidth="6"/></g>
    </>}
    {kind==='filing' && <g transform="translate(260 126)">
      <rect width="105" height="84" rx="12" fill="#124b94"/><path d="M0 25h105" stroke="#78aefe"/>
      {[18,41,64,87].map(x=><path key={x} d={'M'+x+' 41v1m0 21v1'} stroke="white" strokeWidth="9"/>)}
      <path d="M24 -6v19m57-19v19" stroke="#142f59" strokeWidth="8"/>
    </g>}
    {kind==='formation' && <g transform="translate(235 100)">
      <path d="M0 108V6l61-17v119" fill="#144685"/><path d="M61-11l40 23v96H61" fill="#3184dc"/>
      {[18,40,62,84].map(y=><path key={y} d={'M15 '+y+'h7m14 0h7m34 0h6'} stroke="white" strokeWidth="6"/>)}
    </g>}
    {kind==='stamp' && <path d="M241 166h100v49H241zM260 166v-13a31 31 0 0162 0v13" fill="#1762b7" stroke="#10488e" strokeWidth="8"/>}
    {kind==='profile' && <g fill="#145bac"><circle cx="303" cy="127" r="32"/><path d="M248 209a55 45 0 01110 0Z"/></g>}
  </>
}

function Screen({ kind }) {
  return <>
    <rect x="76" y="42" width="282" height="169" rx="13" fill="#143866"/>
    <rect x="86" y="53" width="262" height="145" rx="6" fill="white"/>
    <path d="M53 211h328l-12 12H65z" fill="#739ccc"/>
    <path d="M87 76h260" stroke="#d6e5f9" strokeWidth="2"/>
    {[101,113,125].map(x=><circle key={x} cx={x} cy="65" r="3" fill="#4987ce"/>)}
    {kind==='tech' ? <>
      <rect x="100" y="89" width="112" height="96" rx="6" fill="#115ab4"/>
      <path d="M135 124l-13 13 13 13m42-26 13 13-13 13m-15-32-12 38" stroke="white" strokeWidth="5" fill="none"/>
      <path d="M233 100h76m-76 18h46m-46 18h86" stroke="#8bbafa" strokeWidth="8"/>
      <rect x="232" y="155" width="51" height="19" rx="5" fill="#143866"/>
    </> : <>
      {[0,1,2,3].map(i=><g key={i} transform={'translate('+(99+i*59)+' 92)'}>
        <rect width="48" height="88" rx="6" fill={i===1?'#105dba':'#e0eeff'}/>
        <path d="M11 21h26M11 41h16m-16 12h22" stroke={i===1?'white':'#79a0d3'} strokeWidth="5"/>
        <rect x="10" y="68" width="28" height="9" rx="4" fill={i===1?'#b1e9ff':'#2161aa'}/>
      </g>)}
    </>}
  </>
}

function Illustration({ kind }) {
  if (['formation','filing','agreement','profile','stamp'].includes(kind)) return <Sheet kind={kind}/>
  if (['tech','pricing'].includes(kind)) return <Screen kind={kind}/>
  if (kind==='design') return <>
    <rect x="88" y="40" width="237" height="170" rx="12" fill="white" stroke="#94b9e8"/>
    <rect x="106" y="59" width="201" height="92" rx="6" fill="#cce5ff"/>
    <circle cx="259" cy="87" r="17" fill="#edae51"/>
    <path d="M106 151l68-78 62 78Z" fill="#4b8ede"/>
    <path d="M189 151l48-52 70 52Z" fill="#144783"/>
    {['#173e79','#2475d2','#93c7fa','#f1be67'].map((color,i)=>
      <rect key={color} x={107+i*43} y="165" width="35" height="27" rx="3" fill={color}/>)}
    <g transform="translate(378 49) rotate(24)">
      <rect width="22" height="147" rx="6" fill="#0a467c"/>
      <path d="M0 137h22l-11 29z" fill="#e1a454"/>
      <path d="M0 22h22" stroke="#fec96c" strokeWidth="9"/>
    </g>
  </>
  if (kind==='address') return <>
    <path d="M65 73l108-28 92 28 110-28v140l-110 28-92-28-108 28Z" fill="white" stroke="#9fc1ed"/>
    <path d="M173 45l92 28v140l-92-28Z" fill="#deedff"/>
    <path d="M66 146l107-28 92 37 110-27M121 60v138m190-138v140" stroke="#b2d5fa" strokeWidth="10" fill="none"/>
    <ellipse cx="217" cy="169" rx="27" ry="7" fill="#96bae4"/>
    <path d="M217 165C205 147 164 113 164 81a53 53 0 11106 0c0 32-41 66-53 84Z" fill="#0e53a8"/>
    <circle cx="217" cy="81" r="20" fill="white"/>
  </>
  if (kind==='workspace') return <>
    <rect x="65" y="43" width="310" height="164" rx="5" fill="#fff" stroke="#184c93" strokeWidth="7"/>
    <path d="M195 44v95m0 38v29m92-162v38m0 37v88" stroke="#184c93" strokeWidth="6"/>
    <rect x="93" y="100" width="75" height="50" rx="16" fill="#abcdf6"/>
    {[109,150].map(x=><path key={x} d={'M'+x+' 80v1m0 88v1'} stroke="#225ba8" strokeWidth="21"/>)}
    {[218,309].map(x=><g key={x}>
      <rect x={x} y="61" width="43" height="26" rx="5" fill="#669fea"/>
      <rect x={x} y="162" width="43" height="26" rx="5" fill="#669fea"/>
      <path d={'M'+(x+21)+' 105v1m0 37v1'} stroke="#143866" strokeWidth="17"/>
    </g>)}
  </>
  if (kind==='contact') return <>
    <path d="M89 63q0-20 20-20h165q20 0 20 20v73q0 20-20 20H154l-40 32v-32h-5q-20 0-20-20z" fill="white" stroke="#a9caf5"/>
    <path d="M127 79h123m-123 24h84" stroke="#4988ce" strokeWidth="9"/>
    <path d="M210 133q0-18 18-18h124q18 0 18 18v44q0 18-18 18h-8v26l-38-26h-78q-18 0-18-18z" fill="#0b50a6"/>
    {[263,289,315].map(x=><circle key={x} cx={x} cy="156" r="6" fill="white"/>)}
  </>
  if (kind==='library') return <>
    <path fill="#174882" d="M69 73h302v138H69z"/>
    {[1,-1].map(d=><g key={d} transform={'translate(220 0) scale('+d+' 1)'}>
      <path d="M0 70Q55 30 138 53v143Q54 174 0 211Z" fill="white" stroke="#bfd7f7"/>
      {[88,106,124,142,160].map(y=><path key={y} d={'M23 '+y+'q43-18 94-10'} fill="none" stroke="#9fbfea" strokeWidth="5"/>)}
    </g>)}
    <path d="M300 43h24v71l-12-12-12 12Z" fill="#1970d4"/>
  </>
  if (kind==='growth') return <>
    {[0,1,2,3].map(i=><rect key={i} x={92+65*i} y={170-i*27} width="44" height={44+i*27} rx="7" fill={['#96bff8','#629de7','#2670cb','#0d448b'][i]}/>)}
    <path d="M89 140l88-64 50 20 91-64m-40 0h40v37" fill="none" stroke="#133d74" strokeWidth="9"/>
  </>
  return <>
    <path d="M104 77H333V185H104Z" stroke="#6da0de" strokeWidth="4" strokeDasharray="6 9" fill="none"/>
    {[[103,76],[334,76],[103,182],[334,182]].map(([x,y],i)=><g key={x+y} transform={'translate('+x+' '+y+')'}>
      <rect x="-32" y="-32" width="64" height="64" rx="16" fill="white"/>
      <path d={['M-13 12v-25h26v25zm6-16h14m-14 8h9','M-14 8L-5-2 1 4 14-10','M-8-10l-10 10 10 10m16-20L18 0 8 10','M0-16l15 8v12L0 16-15 4V-8Z'][i]} stroke="#145bab" strokeWidth="4" fill="none"/>
    </g>)}
    <circle cx="218" cy="128" r="48" fill="#134e9e"/>
    <path d="M192 129l18 16 34-35" stroke="white" strokeWidth="8" fill="none"/>
  </>
}

const previewKinds = {
  search: 'growth', mobile: 'tech', automation: 'network', finance: 'filing',
  market: 'network',
}

export default function TopicArt({ kind, categories }) {
  if (categories) return <div className="topic-market">
    <TopicArt kind="market" />
    <div className="topic-categories">
      {categories.slice(0,4).map(c => <div key={c.slug}>{c.name}{c.soon && <small> · Coming soon</small>}</div>)}
    </div>
  </div>
  return <HeroScene kind={kind}><Preview kind={previewKinds[kind] || kind} /></HeroScene>
}

function Preview({ kind }) {
  const id = useId()
  return <svg className={'topic-art topic-art--'+kind} viewBox="0 0 440 250" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id={id} x2="1" y2="1"><stop stopColor="#eff7ff"/><stop offset="1" stopColor="#c4ddff"/></linearGradient>
    </defs>
    <rect x="10" y="10" width="420" height="230" rx="26" fill={'url(#'+id+')'}/>
    <circle cx="215" cy="125" r="102" fill="none" stroke="white" strokeWidth="2" strokeDasharray="3 7"/>
    <ellipse cx="219" cy="218" rx="146" ry="9" fill="#10376a" opacity=".1"/>
    <Illustration kind={kind}/>
  </svg>
}
