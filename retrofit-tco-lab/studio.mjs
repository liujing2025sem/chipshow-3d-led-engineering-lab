import {defaults,plan} from './retrofit_tco_core.mjs'
import {locales} from './locales.mjs'
import {drawing,elevation,costChart,cameraChart} from './drawings.mjs'
import {banner,clause,pdf} from './submittal.mjs'

const $=s=>document.querySelector(s)
const tabs=[...document.querySelectorAll('[role=tab]')]
const mobile=matchMedia('(max-width:760px)')
const compact=matchMedia('(max-width:1120px)')
const rootUrl='https://liujing2025sem.github.io/chipshow-3d-led-engineering-lab/retrofit-tco-lab/'
const subDir=Object.hasOwn(locales,document.documentElement.lang)&&document.documentElement.lang!=='en'&&location.pathname.includes('/'+document.documentElement.lang+'/')
const prefix=subDir?'../':'./'
const hubPrefix=subDir?'../../':'../'
const localeUrl=code=>code==='en'?rootUrl:rootUrl+code+'/'
const schema=JSON.parse($('#schema').textContent)
async function data(name,key,expected){
  const response=await fetch(new URL('./data/'+name+'.json',import.meta.url))
  if(!response.ok) throw Error(name+' HTTP '+response.status)
  const rows=await response.json()
  if(rows.length!==expected || new Set(rows.map(r=>r[key])).size!==expected) throw Error('Dataset mismatch: '+name)
  return rows
}
const [products,markets,presets]=await Promise.all([
  data('product_catalogue_2026_12','variant_id',11),
  data('regional_tariffs_7markets_2026_12','region_id',7),
  data('retrofit_benchmark_presets','preset_id',7)
])
const catalogue=new Map(products.map(p=>[p.variant_id,p]))
for(const p of products){
  const amounts=[p.width_mm,p.height_mm,p.depth_mm,p.kg,p.typ_w,p.max_w,p.pitch_x_mm,p.pitch_y_mm,p.pixels_x,p.pixels_y,p.psus_per_cabinet,p.psu_leakage_ua,p.nits]
  if(!amounts.every(v=>Number.isFinite(v)&&v>0) || !p.url.startsWith('https://www.chipshow.com/')) throw Error(p.variant_id)
}
for(const r of markets) if(![r.rate,r.cop,r.voltage,r.breaker].every(n=>Number.isFinite(n)&&n>0)) throw Error(r.region_id)
for(const p of presets) if(!catalogue.has(p.variant_id)||![p.opening.width,p.opening.height,...Object.values(p.legacy)].every(Number.isFinite)) throw Error(p.preset_id)

function language(){
  const hash=location.hash.slice(1)
  const explicit=new URLSearchParams(hash).get('lang') || new URLSearchParams(location.search).get('lang') || hash
  if(Object.hasOwn(locales,explicit)) return explicit
  const docLang=document.documentElement.lang
  return Object.hasOwn(locales,docLang)?docLang:'en'
}
const state={locale:language(),view:'fit',input:defaults(presets[0],markets[0])}
const drafts=new Map()
let l,active,toastTimer
const icon=d=>`<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`
const paths={pdf:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',svg:'M4 4h16v16H4zM4 12h16M12 4v16',copy:'M8 8h12v13H8zM16 8V3H3v13h5',quote:'M14 4h6v6m0-6L9 15m1-10H4v15h15v-6'}
const info=icon('M12 8h.01M12 12v4M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0')
const bdi=v=>`<bdi dir="ltr">${v}</bdi>`
const fmt=(v,digits=3)=>new Intl.NumberFormat(state.locale,{maximumFractionDigits:digits}).format(v)
const quantity=(v,u='',digits=3)=>bdi(fmt(v,digits)+' '+u)
const pair=(a,b,u)=>bdi(`${fmt(a,4)} × ${fmt(b,4)} ${u}`)
const notice=text=>`<p class="notice">${info}<span>${text}</span></p>`
const options=(entries,value)=>entries.map(([k,v])=>`<option value="${k}" ${k===value?'selected':''}>${v}</option>`).join('')
const select=(id,title,items,value)=>`<label class="wide" for="${id}">${title}<select id="${id}">${options(items,value)}</select></label>`
function field(group,key,title,unit,min=0,max=100000,step=.001,optional=false){
  const id=group+'-'+key,saved=state.input[group][key]
  const value=drafts.has(id)?drafts.get(id).raw:(saved===undefined?'':saved)
  return `<label for="${id}">${title} ${bdi(unit)}<input dir="ltr" id="${id}" type="number" min="${min}" max="${max}" step="${step}" value="${value}" ${optional?'':'required'}></label>`
}
const group=(title,html,expanded=false)=>`<details ${expanded?'open':''}><summary>${title}</summary><div class="fields">${html}</div></details>`
function fields(){
  const {product,tariff,installation:i,operation:op}=state.input
  const unit=tariff.currency
  const fit=`<div class="fields">
    ${field('opening','width',l.width,'mm',1,50000)}${field('opening','height',l.height,'mm',1,50000)}
    ${select('product',l.product,products.map(p=>[p.variant_id,p.model]),product)}
    <label for="edge" class="wide">${l.edge} <output for="edge" dir="ltr">${i.left} mm</output>
    <input id="edge" type="range" min="0" max="50" step=".1" value="${i.left}"></label>
    ${field('installation','supportKg',l.supportKg,'kg',0,100000,.001,true)}
    ${field('installation','recess',l.recess,'mm',0,2000)}
    </div>`
  const mount=group(l.section,field('installation','gx',l.joint+' X','mm',0,50)+field('installation','gy',l.joint+' Y','mm',0,50)+
    field('installation','bracket',l.bracket,'mm',0,1000)+field('installation','cable',l.cable,'mm',0,1000)+
    field('installation','mountHeight',l.mountHeight,'mm',0,50000,.001,true)+
    select('path',l.path,['unknown','yes','no'].map(k=>[k,l[k]]),i.path)+
    select('substrate',l.substrate,['unknown','steel','concrete','glass'].map(k=>[k,l[k]]),i.substrate))
  const old=group(l.old,field('legacy','panelCount',l.panelCount,'',1,10000,1)+field('legacy','panelKg',l.panelKg,'kg')+
    field('legacy','removedMountKg',l.removedMountKg,'kg')+field('legacy','watts',l.watts,'W',0,10000000)+
    field('legacy','px',l.width,'px',0,100000,1)+field('legacy','py',l.height,'px',0,100000,1))
  const cost=`<div class="fields">
    ${select('region',l.region,markets.map(r=>[r.region_id,r.region_id+' · '+r.currency]),tariff.region_id)}
    ${field('operation','rate',l.rate,unit+'/kWh',0,100000,.0001)}
    ${field('operation','days',l.days,'',1,365,1)}
    <label class="wide" for="hours">${l.hours}<output for="hours" dir="ltr">${op.hours} h</output><input id="hours" type="range" min="0" max="24" step=".5" value="${op.hours}"></label>
    ${catalogue.get(product).indoor?field('operation','conditioned',l.conditioned,'0–1',0,1)+field('operation','cop','COP','',0,30):''}
    </div>`+group('TCO · '+unit,['Capital','Maintenance'].map(key=>['old','new'].map(k=>
      field('operation',k+key,l[k==='old'?'old':'led']+' · '+l[key.toLowerCase()],'',0,1e10,.01,true)).join('')).join(''))+
    group(l.schedule,[['voltage',l.voltage,'V',1,1000],['breaker',l.breaker,'A',1,2000],['pf','PF','',.01,1],['background',l.background,'µA',0,8999,1],['noncontinuous',l.noncontinuous,'A',0,2000]]
      .map(a=>field('electrical',...a)).join(''))
  const camera=`<div class="fields">${[['focal','mm',.1,2000],['sensor','µm',.01,200],['distance','m',.001,5000],['shutter','1/s',1,100000],['lux','lx',0,200000],['black','nit',0,100]]
    .map(([key,...rest])=>field('optics',key,l[key],...rest)).join('')}</div>`
  const groups={fit:`<h2>${l.opening}</h2>`+fit+mount+old,cost:`<h2>${l.cost}</h2>`+cost+old,camera:`<h2>${l.camera}</h2>`+camera}
  $('#fields').innerHTML=groups[state.view]
}

function table(id,title,labels,rows){
  const cols=labels.map((s,i)=>`--col-${i+1}:'${s}'`).join(';')
  return `<h3 id="${id}">${title}</h3><div class="table" tabindex="0" role="region" aria-labelledby="${id}" style="${cols}">
  <table><thead><tr>${labels.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>
  ${rows.map(row=>`<tr>${row.map(v=>`<td>${bdi(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
const stats=items=>`<dl>${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
const missing=r=>notice(l.invalid+' · '+r.fields.map(k=>k==='cop'?'COP':l[k]).join(' / '))
const isolateNumbers=text=>state.locale==='ar'?text.replace(/[+≤≥<>=×÷0-9][+≤≥<>=×÷0-9.,:/()\-–% A-Za-zµ°′″]*[0-9A-Za-z%″]/g,m=>bdi(m)):text
function fitView(a){
  const {geometry:g,canvas:{value:c},input:i,product:p,load,flags}=a
  const ada=flags.includes('context')?l.mountHeight+' / '+l.path+' · '+l.unknown:
    flags.includes('review')?l.invalid+' '+bdi(flags.includes('over4in')?'> 101.6 mm':'> 100 mm'):flags.includes('screen')?bdi('≤ 100 mm'):'—'
  const review={steel:l.connections,concrete:l.anchors,glass:l.frame,unknown:l.verify}
  const service=p.variant_id.startsWith('cmax_')?l.vacuum:p.variant_id.startsWith('cshine_')?l.magnet:
    p.ip==='IP66'?l.access:p.ip==='IP67'?l.module:l.unknown
  const loadInfo=load.status==='known'?bdi(`${fmt(load.value.deltaKg)} kg / ${fmt(load.value.deltaPsf)} psf`):l.supportKg+' · '+l.unknown
  return `<div class="sheet-title"><h2>${bdi(p.model)}</h2><strong>${bdi(`${fmt(g.cols,4)} × ${fmt(g.rows,4)} = ${g.count}`)}</strong></div>
    ${flags.includes('short')?notice(l.short+' '+bdi(g.shortfall.width+' / '+g.shortfall.height+' mm')):''}
    <div class="blueprint">${elevation(a,l,compact.matches)}</div>
    <div class="rule">${l.trim} ${bdi(`L/R ${g.left} / ${g.right} mm　 T/B ${g.top} / ${g.bottom} mm`)}</div>
    ${stats([[l.size,pair(g.width,g.height,'mm')],[l.mass,quantity(g.kg,'kg')],[l.canvas,pair(c.width,c.height,'px')]])}
    ${c.loss?notice(l.loss+' '+bdi(`≤ ${fmt(c.requiredPitch,5)} mm · ${fmt(i.legacy.px,0)} × ${fmt(i.legacy.py,0)} px → ${fmt(c.width,0)} × ${fmt(c.height,0)} px`)):''}
    <p>${l.old} ${quantity(g.legacyKg,'kg')} · ${l.relief} &nbsp;${loadInfo}</p>
    <p>${l.projection} ${quantity(g.projection,'mm')} · ${bdi('ADA §307.2 · 100 mm / 4 in = 101.6 mm')} · ${ada}</p>
    <p>${bdi('DIN 18040-1')} · ${l.din}</p>
    <p>${l.substrate} · ${l[i.installation.substrate]} · ${review[i.installation.substrate]}</p>
    <p>${service} ${bdi(p.indoor?'0 mm':p.ip || '')}</p>`
}
function schedule(a){
  const {electrical:r,input:i}=a
  const b=r.value
  const check=a.flags.includes('check277')?notice(bdi(i.electrical.voltage+' V > 240 V')+' · '+l.check277):''
  if(r.status==='required') return check+missing(r)
  return check+table('branches',l.schedule+' · '+bdi(i.tariff.code),[l.circuits,l.panelCount+' max','A max¹','RCD mA'],
    [[b.circuits,b.largest,fmt(b.branchA),fmt(b.branchUa/1000)]])+
    `<p>${bdi(`${b.maxW} W / (${i.electrical.voltage} V × ${i.electrical.pf} PF) = ${fmt(b.amps)} A · ¹ × ${i.tariff.region_id==='US_NEC'?1.25:1} + ${i.electrical.noncontinuous} A`)}</p>
    <p>${bdi(`${b.psus} PSU · ${b.leakageUa/1000} mA / 30 mA RCD &lt; 9 mA · ≤ ${b.limit} PSU / RCD`)}</p>`
}
function costView(a){
  const {cost:r,input:i}=a
  const currency=i.tariff.currency
  if(r.status==='required') return missing(r)+schedule(a)
  const c=r.value
  return `<h2>${l.cost} · ${bdi(currency)} · ${c.mode==='energy'?l.display+' + '+l.cooling:'TCO'}</h2>
    <div class="legend"><span>${l.old}</span><span>${l.led}</span></div>
    ${costChart(a,l,compact.matches)}
    ${stats([ [l.savings,quantity(c.years[5].savings,currency,2)],[l.display,bdi((c.displayDelta>0?'+':'')+fmt(c.displayDelta)+' kWh')],[l.cooling,quantity(c.led.cooling*5,'kWh')] ])}
    ${c.mode==='energy'?notice(l.energy):''}
    <p>${l.watts} · ${bdi(`${fmt(c.old.watts)} W → ${fmt(c.led.watts)} W · ${fmt(c.led.heat)} BTU/h`)}</p>
    ${table('years',l.cost+' · '+currency,[l.year,l.old,l.led,l.savings],c.years.map(row=>[row.year,...[row.legacy,row.proposed,row.savings].map(v=>fmt(v,2))]))}
    ${table('heat',l.cooling,[l.preset,l.display+' kWh','BTU/h',l.cooling+' kWh'],[c.old,c.led].map((v,k)=>[k?'LED':l.old,fmt(v.display),fmt(v.heat),fmt(v.cooling)]))}
    ${schedule(a)}
    <p><a href="${i.tariff.url}" target="_blank" rel="noopener">${bdi(i.tariff.source)}</a> · ${bdi(i.tariff.as_of)} ${i.tariff.comparison?`<a href="${i.tariff.comparison}" target="_blank" rel="noopener">DEWA · AED</a>`:''}</p>`
}
function cameraView(a){
  if(a.optics.status==='required') return missing(a.optics)
  const v=a.optics.value
  return `<h2>${l.camera} · ${bdi(a.product.model)}</h2>
    <div class="legend"><span>${l.acuity} 1′</span><span>Nyquist</span><span>${l.distance} ${quantity(a.input.optics.distance,'m')}</span></div>
    ${cameraChart(a,l,compact.matches)}
    ${table('samples',l.samples,['H / V','P (mm)',l.acuity+' (m)','Nyquist (m)',l.samples],
      v.axes.map((x,j)=>[j?'V':'H',fmt(x.pitch,5),fmt(x.acuity),fmt(x.nyquist),fmt(x.samples)]))}
    ${stats([ [l.periods,v.periods===null?l.unknown:quantity(v.periods)],['ACR',v.contrast===null?'—':quantity(v.contrast,': 1')],['L · '+(a.flags.includes('hot')?'55°C':'LED'),quantity(v.white,'nit')] ])}
    <p>${l.shutter} · ${bdi(`1/${a.input.optics.shutter} s`)} · ${a.product.opaque?quantity(a.product.refresh_hz,'Hz'):quantity(a.product.openness_pct,'%')+' · ACR ⊘'}</p>
    ${notice(l.test)}`
}

function render(){
  const input=state.input,p=catalogue.get(input.product)
  const domBad=[...$('#rail').querySelectorAll('input')].find(el=>!el.validity.valid)
  const bad=domBad?{label:domBad.labels[0].textContent,range:domBad.min+' – '+domBad.max}:drafts.values().next().value
  active=bad?undefined:plan(input,p)
  const fit=active?.status==='fit'
  $('#error').hidden=fit
  $('#manual').hidden=true
  for(const button of document.querySelectorAll('.actions button')) button.disabled=!fit
  $('#selection').textContent=p.model
  $('#quote').href=p.url
  $('#quote').setAttribute('aria-label',l.quote+' · '+p.model)
  if(!fit){
    for(const inner of document.querySelectorAll('.panel-inner')) inner.replaceChildren()
    $('#error').innerHTML=bad?notice(l.invalid+' · '+bad.label+' '+bdi(bad.range)):
      notice(l.nofit+' '+bdi(active.shortfall.width+' / '+active.shortfall.height+' mm'))
    return
  }
  $('#fit .panel-inner').innerHTML=fitView(active)
  $('#cost .panel-inner').innerHTML=costView(active)
  $('#camera .panel-inner').innerHTML=cameraView(active)
  const faqs=[1,2,3].map(k=>`<details><summary>${isolateNumbers(l['q'+k])}</summary><p>${isolateNumbers(l['a'+k])}</p></details>`).join('')
  $('.eng-spec-note').innerHTML=`${l.verify}
    <p>${l.basis} ${bdi('ADA §307.2 · 27 in &lt; h ≤ 80 in')}</p>
    ${faqs}
    <p><a href="${prefix}data/product_catalogue_2026_12.json">${l.product} JSON</a>
    <a href="${prefix}data/retrofit_benchmark_presets.json">${l.preset} JSON</a>
    <a href="${prefix}data/regional_tariffs_7markets_2026_12.json">${l.region} JSON</a>
    <a href="${prefix}data/regional_tariffs_7markets_2026_12.csv">${l.region} CSV</a>
    <a href="${hubPrefix}" dir="ltr">3D Lab</a>
    <a href="${hubPrefix}multilang/" dir="ltr">15-Lang</a>
    <a href="${hubPrefix}gallery/" dir="ltr">Gallery</a>
    <a href="${hubPrefix}datasets/" dir="ltr">Datasets</a>
    <a href="${hubPrefix}rfp-copilot/" dir="ltr">RFP Copilot</a>
    <a href="https://www.chipshow.com/3d-lab/" target="_blank" rel="noopener" dir="ltr">chipshow.com/3d-lab</a></p>`
}
function switchView(view,match=false){
  state.view=view
  for(const tab of tabs){
    const current=tab.getAttribute('aria-controls')===view
    tab.setAttribute('aria-selected',String(current))
    tab.tabIndex=current?0:-1
    const panel=$('#'+tab.getAttribute('aria-controls'))
    if(current){panel.removeAttribute('hidden');panel.tabIndex=0}
    else{panel.setAttribute('hidden','until-found');panel.removeAttribute('tabindex')}
  }
  fields()
  if(!match || !active) render()
}
tabs.forEach((tab,index)=>{
  const view=tab.getAttribute('aria-controls')
  tab.onclick=()=>switchView(view)
  $('#'+view).addEventListener('beforematch',()=>switchView(view,true))
  tab.onkeydown=event=>{
    const step=state.locale==='ar'?-1:1
    const next={ArrowRight:index+step,ArrowLeft:index-step,Home:0,End:2}[event.key]
    if(next===undefined) return
    event.preventDefault()
    const target=tabs[(next+3)%3]
    target.focus()
    target.click()
  }
})
function localize(){
  const lang=state.locale
  l=locales[lang]
  document.documentElement.lang=lang
  document.documentElement.dir=lang==='ar'?'rtl':'ltr'
  $('.brand > a').href=hubPrefix
  $('h1').textContent=l.title
  $('label[for=language]').textContent=l.lang
  $('[role=tablist]').setAttribute('aria-label',l.title)
  document.title='Chipshow '+l.title
  $('meta[name=description]').content=[l.fit,l.cost,l.camera,l.pdf].join(' · ')
  const url=localeUrl(lang)
  $('[rel=canonical]').href=url
  const appNode=schema['@graph'].find(n=>n['@type']==='WebApplication')
  Object.assign(appNode,{name:document.title,url,inLanguage:lang,description:$('meta[name=description]').content})
  const faqNode=schema['@graph'].find(n=>n['@type']==='FAQPage')
  faqNode.inLanguage=lang
  faqNode.mainEntity=[1,2,3].map(k=>({'@type':'Question',name:l['q'+k],acceptedAnswer:{'@type':'Answer',text:l['a'+k]}}))
  $('#schema').textContent=JSON.stringify(schema)
  $('#language').innerHTML=options(Object.entries(locales).map(([k,v])=>[k,v.lang]),lang)
  $('label[for=preset]').textContent=l.preset
  $('label[for=clause]').textContent=l.copy
  const preset=$('#preset')
  const previous=preset.selectedIndex
  preset.replaceChildren(...['2×2 Samsung VM55B-U','3×3 LCD 55″','4×4 LCD 55″ · 4K','16:9 '+l.venue,'EU · '+l.glass,l.mall,l.pylon].map((v,i)=>new Option(v,i)))
  preset.selectedIndex=Math.max(0,previous)
  for(const tab of tabs) tab.textContent=l[tab.getAttribute('aria-controls')]
  $('#inputs > summary').textContent=l.inputs
  for(const [id,path] of Object.entries(paths)){
    const title=id==='svg'?l.pdf.replace('PDF','SVG'):l[id]
    $('#'+id).innerHTML=icon(path)+`<span>${title}</span>`
    $('#'+id).setAttribute('aria-label',title)
  }
  fields()
  render()
}
$('#language').onchange=event=>{
  state.locale=event.target.value
  const targetPath=subDir?(state.locale==='en'?'../':'../'+state.locale+'/'):'?lang='+state.locale
  history.replaceState(null,'',targetPath)
  localize()
}
window.onhashchange=()=>{state.locale=language();localize()}
$('#preset').onchange=event=>{
  const k=event.target.selectedIndex
  drafts.clear()
  state.input=defaults(presets[k],k===4?markets[1]:state.input.tariff)
  fields()
  render()
}
$('#rail').onsubmit=event=>event.preventDefault()
$('#rail').oninput=({target:el})=>{
  const {id,value}=el,input=state.input
  if(!el.validity.valid){
    drafts.set(id,{raw:value,label:el.labels[0].textContent,range:el.min+' – '+el.max})
    render()
    return
  }
  drafts.delete(id)
  if(id==='product'){
    input.product=value
    if(!catalogue.get(value).indoor){drafts.delete('operation-conditioned');drafts.delete('operation-cop')}
  }else if(id==='region'){
    const t=markets.find(m=>m.region_id===value)
    input.tariff=t
    for(const key of ['operation-rate','operation-cop','operation-oldCapital','operation-newCapital','operation-oldMaintenance','operation-newMaintenance','electrical-voltage','electrical-breaker']) drafts.delete(key)
    Object.assign(input.operation,{rate:t.rate,cop:t.cop,oldCapital:null,newCapital:null,oldMaintenance:null,newMaintenance:null})
    Object.assign(input.electrical,{voltage:t.voltage,breaker:t.breaker})
    fields()
    $('#region').focus()
  }else if(id==='edge' || id==='hours'){
    const v=el.valueAsNumber
    if(id==='edge') Object.assign(input.installation,{left:v,right:v,top:v,bottom:v})
    else input.operation.hours=v
    $('output[for='+id+']').textContent=value+(id==='edge'?' mm':' h')
  }else if(id==='path'||id==='substrate') input.installation[id]=value
  else{
    const [group,key]=id.split('-')
    input[group][key]=value===''?null:el.valueAsNumber
  }
  render()
}
function download(ext,type,bytes){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([bytes],{type}))
  a.download='Chipshow-'+active.product.variant_id+'-'+state.locale+'.'+ext
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('#pdf').onclick=async()=>download('pdf','application/pdf',pdf(active,await banner(document.title,state.locale==='ar')))
$('#svg').onclick=()=>download('svg','image/svg+xml',drawing(active))
$('#copy').onclick=async()=>{
  const text=clause(active,l)
  try{
    await navigator.clipboard.writeText(text)
  }catch{
    $('#manual').hidden=false
    $('#clause').value=text
    $('#clause').focus()
    $('#clause').select()
    return
  }
  $('#toast').textContent=l.copied
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('#toast').textContent='',2400)
}
mobile.onchange=()=>$('#inputs').open=!mobile.matches
compact.onchange=render
mobile.onchange()
localize()
