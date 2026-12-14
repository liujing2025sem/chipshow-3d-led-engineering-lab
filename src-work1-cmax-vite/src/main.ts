import './style.css'
import * as T from 'three'
import {addIcons,icon} from './icons'
import {language,localize,t,Label,Language} from './locale'
import {buildModel,Mode,View} from './model'
import {studio} from './stage'
import {boardroom} from './room'
import {layerNames} from './service'

const el=<E extends HTMLElement=HTMLElement>(id:string)=>{
  const result=document.getElementById(id)
  if(!result) throw Error('Missing element #'+id)
  return result as E
}
const buttons=(key:string)=>document.querySelectorAll<HTMLButtonElement>('button[data-'+key+']')
function mark(key:string,value:string){
  for(const btn of buttons(key)) btn.setAttribute('aria-pressed',String(btn.dataset[key]===value))
}
const canvas=el<HTMLCanvasElement>('scene')
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
const scene=new T.Scene(), camera=new T.PerspectiveCamera(22,1,1,36000)
const illuminate=studio(scene)
const {screen,update,main}=buildModel(scene)
renderer.autoClear=false
const meeting=boardroom(scene)
const {clamp,lerp,smoothstep}=T.MathUtils
const labels=layerNames.map(()=>{
  const span=document.createElement('span')
  el('labels').append(span)
  return span
})
const [gloss,matte]=el('optics').querySelectorAll('span')
const spread=el<HTMLInputElement>('spread'),lux=el<HTMLInputElement>('lux')
const tour=el<HTMLButtonElement>('tour'),cue=el('cue'),progress=tour.querySelector('b')!
const layersButton=document.querySelector<HTMLButtonElement>('[data-menu="layers"]')!
const maintain=el('maintain'),environment=el('environment')
const quote=document.querySelector<HTMLAnchorElement>('.quote')!, bidToast=el('bidToast')
const canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const target={yaw:0,pitch:.165,zoom:1,x:0,y:0,z:0,pair:1,wall:0,cut:0,service:0,room:0}
const live={...target}
let mode:Mode='pair',view:View='home',spin=false,menu='',width=0,height=0
const poses:Record<View,number[]>={
  home:[-.54,.19],front:[0,0],back:[Math.PI,0],side:[Math.PI/2,0],top:[0,Math.PI/2],
  service:[.73,.205],cut:[1.13,.24]
}
function describe(id:string,key:Label) {
  const button=el(id)
  button.title=t(key)
  button.setAttribute('aria-label',button.title)
}
function setSpin(on:boolean){
  spin=on
  el('spin').setAttribute('aria-pressed',String(on))
  describe('spin',on?'Stop rotation':'Auto-rotate')
}
function focus(next:View) {
  setSpin(false)
  view=next
  const [yaw,pitch]=poses[view]
  const home=next==='home'
  target.yaw=home && mode!=='single'?mode==='pair'?0:-.115:yaw
  target.pitch=home && mode!=='single'?mode==='pair'?.165:.07:pitch
  live.yaw=target.yaw+Math.atan2(Math.sin(live.yaw-target.yaw),Math.cos(live.yaw-target.yaw))
  target.zoom=1
  target.x=target.y=target.z=0
  mark('view',view)
}
function setSpread(fraction:number) {
  target.cut=fraction
  const percent=String(Math.round(fraction*100))
  spread.value=percent
  el('percent').textContent=percent+'%'
  layersButton.classList.toggle('selected',fraction>0)
}
function change(next:Mode,angle:View='home',fraction=0) {
  mode=next
  if(next!=='wall') el('csSizes').querySelector('input')!.checked=true
  el('studio').classList.toggle('compact',next!=='pair')
  el('studio').classList.toggle('macro',angle==='service')
  target.pair=Number(next==='pair')
  target.wall=Number(next==='wall')
  target.service=Number(angle==='service')
  setSpread(fraction)
  focus(angle)
  mark('mode',mode)
  el('dimensions').textContent=mode==='wall'?'2560 × 1440 mm · 16:9':'640 × 480 × 70 mm · 4:3'
  updateQuote()
  maintain.setAttribute('aria-pressed',String(angle==='service'))
  maintain.querySelector('span')!.textContent=t(target.service?'Reinstall':'Front service')
}
function locate() {
  if(!menu) return
  const panel=el(menu)
  const btn=document.querySelector('[data-menu="'+menu+'"]')!.getBoundingClientRect()
  panel.style.left=clamp(btn.x+(btn.width-panel.offsetWidth)/2,8,width-8-panel.offsetWidth)+'px'
}
function open(id='') {
  menu=id
  for(const btn of buttons('menu')) {
    const on=btn.dataset.menu===menu
    el(btn.dataset.menu!).hidden=!on
    btn.setAttribute('aria-expanded',String(on))
  }
  locate()
}
function resize() {
  width=canvas.clientWidth
  height=canvas.clientHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.85,Math.sqrt(2900000/(width*height))))
  renderer.setSize(width,height,false)
  camera.aspect=width/height
  if(target.room) meeting.render(renderer,camera.aspect,lux.valueAsNumber)
  camera.setViewOffset(width,height,0,0,width,height)
  locate()
}
function inspect(angle:View) {
  const special=angle==='service'||angle==='cut'
  change(mode==='wall'&&!special?'wall':'single',angle,angle==='cut'?1:0)
  open(angle==='cut'?'layers':'')
}
function reset() {
  change(mode)
  open()
}
function zoom(s:number) {
  target.zoom=clamp(target.zoom*s,.53,4.7)
}
function setEnvironment(room:boolean) {
  target.room=Number(room)
  mark('room',String(target.room))
  el('studio').classList.toggle('room',room)
  el('place').textContent=t(room?'Executive boardroom':'Studio')
  environment.title=el('place').textContent
  environment.querySelector('svg')!.outerHTML=icon(room?'room':'studio')
  updateQuote()
  if(room) meeting.render(renderer,camera.aspect,lux.valueAsNumber)
}
function setContent(index:number) {
  mark('content',String(index))
  el('swatch').className=['wave','test','specs','black'][index]
  screen.u.content.value=index
}
function setOptical(index:number) {
  screen.u.optical.value=index
  mark('ag',String(index))
  updateQuote()
}
function setLight(value:number) {
  lux.valueAsNumber=value
  screen.u.illumination.value=value
  if(target.room) meeting.render(renderer,camera.aspect,value)
  el('reading').textContent=value+' lx'
  updateQuote()
  if(touring) cue.querySelector('output')!.textContent=value+' lx'
}

// Relative times in seconds. Each chapter uses the same camera and mechanism
// targets as the manual controls. No queued actions survive interruption.
function hero() {
  setEnvironment(false)
  setContent(0)
  setOptical(0)
  setLight(220)
  change('pair')
}
const chapters=[
  {at:0, label:'Die-cast magnesium honeycomb',enter:hero},
  {at:3.5, label:'Vacuum-assisted front service',enter:()=>change('single','service')},
  {at:10, label:'Five layers, from resin to chassis',enter:()=>change('single','cut')},
  {at:16.5, label:'4×3 wall in the executive boardroom',enter:()=>change('wall','front')},
  {at:21.5, label:'Glossy vs. anti-glare',enter:()=>{
    setEnvironment(false)
    setOptical(2)
    setLight(50)
  }},
  {at:27.5, label:'Front & back',enter:hero}
] as const
const tourDuration=30
let touring=false,chapter=0,elapsed=0
function tourText() {
  tour.querySelector('span')!.textContent=t(touring?'Stop Tour':'Auto Tour')
  cue.querySelector('span')!.textContent=t(chapters[chapter].label)
  cue.querySelector('output')!.textContent=chapter===4?lux.value+' lx':''
}
function setTour(on:boolean) {
  touring=on
  cue.hidden=!on
  tour.setAttribute('aria-pressed',String(on))
  tour.querySelector('svg')!.outerHTML=icon(on?'stop':'play')
  el('studio').classList.toggle('touring',on)
  if(on) {
    open()
    elapsed=chapter=0
    hero()
  } else {
    // Preserve the current camera pose, including a partially completed move.
    for(const k of ['yaw','pitch','zoom','x','y','z'] as const) target[k]=live[k]
    if(view==='cut') setSpread(live.cut)
  }
  tourText()
}
function interrupt() {
  if(touring) setTour(false)
}
function advanceTour(dt:number) {
  elapsed+=dt
  if(elapsed>=tourDuration) return setTour(false)
  progress.style.transform='scaleX('+elapsed/tourDuration+')'
  if(chapter+1<chapters.length && elapsed>=chapters[chapter+1].at) {
    chapters[++chapter].enter()
    tourText()
  }
  const s=elapsed-chapters[chapter].at
  const motion=!reduced.matches
  if(chapter===0 && motion) target.yaw=-.105*smoothstep(s,0,3.5)
  if(chapter===1) {
    if(motion) target.yaw=.73+.14*smoothstep(s,1.3,4.3)
    if(s>=4.4 && target.service) change('single','front')
  }
  if(chapter===2) {
    const fraction=smoothstep(s,.45,2.85)-smoothstep(s,4.55,6.25)
    setSpread(fraction)
    if(motion) target.yaw=1.13-.16*smoothstep(s,2.5,4.7)
  }
  if(chapter===3 && s>=1.45 && !target.room) setEnvironment(true)
  if(chapter===4) {
    const value=50+5*Math.round(90*smoothstep(s,1.1,4.8))
    if(value!==lux.valueAsNumber) setLight(value)
  }
}
function translate(next:Language) {
  bidToast.hidden=true
  localize(next)
  updateQuote()
  labels.forEach((tag,i)=>tag.textContent=t(layerNames[i]))
  el('place').textContent=t(target.room?'Executive boardroom':'Studio')
  environment.title=el('place').textContent
  maintain.querySelector('span')!.textContent=t(target.service?'Reinstall':'Front service')
  describe('fullscreen',document.fullscreenElement?'Exit full screen':'Full screen')
  describe('spin',spin?'Stop rotation':'Auto-rotate')
  tourText()
  locate()
}
// The viewer supplies the grid. Only a closed set of Studio v1 fields enters the URL.
const csDrawer=el('csQuoteDrawer')
const csTrigger=document.querySelector<HTMLButtonElement>('.cs-trigger')!
const csSummary=csDrawer.querySelector<HTMLPreElement>('.cs-qspec')!
const csDirect=el<HTMLAnchorElement>('csQuoteDirect')
const csStatus=el('csCopyStatus')
const csMarket=csDrawer.querySelectorAll<HTMLInputElement>('input[name="market"]')
function updateQuote(){
  const market=Array.from(csMarket).find(radio=>radio.checked)?.value
  if(market!=='EU'&&market!=='US') throw Error('Choose a project market (EU or US)')
  const eu=market==='EU'
  const standard=eu?'CE':'UL 48'
  const hz=eu?50:60
  const wall=mode==='wall'
  el('csSizes').hidden=!wall
  const large=wall&&el<HTMLInputElement>('csLarge').checked
  const cols=wall?(large?8:4):1, rows=wall?(large?6:3):1
  const wMm=cols*640, hMm=rows*480, phases=1, siteV=eu?230:240
  // Canonical intentCodec order. All fields are ASCII and independent of interface language.
  const intent={
    bitDepth:8,catalogVersion:'2026q2-139c0c21a435',controller:'novastar',
    envDomain:'indoor',fps:60,hMm,lamp:'std',market,packMode:null,phases,
    pitchUm:1250,productId:'d1-fixed-3c8f80a13b57d97c7c28',shape:{kind:'flat'},siteV,tier:'standard',v:1,wMm
  }
  const token=btoa(JSON.stringify(intent)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  quote.href=csDirect.href='https://www.chipshow.com/contact/?studio_cfg='+token
  const supply=market+' · '+siteV+'V · '+phases+t('-phase')+' · '+hz+'Hz'
  const voltages=eu?[230,400]:[120,208,240,277]
  el('csVoltage').replaceChildren(...voltages.map(volts=>{
    const option=document.createElement('span')
    option.textContent=volts+'V'
    option.setAttribute('aria-current',String(volts===siteV))
    return option
  }))
  el('csStandard').textContent=standard
  const display=t(mode==='pair'?'Front & back':wall?'4×3 wall':target.cut?'Exploded view':'Cabinet')
  const optics=t((['Anti-glare','Glossy','Split view'] as const)[screen.u.optical.value])
  const lines=[
    'Chipshow C-MAX-A COB · P1.25',
    cols+'×'+rows+' · '+wMm+'×'+hMm+' mm · '+(wall?'16:9':'4:3'),
    '640×480×70 mm · '+t('Die-cast magnesium honeycomb chassis'),
    t('Viewing')+' · '+display+' · '+t(target.room?'Executive boardroom':'Studio'),
    t('Vacuum-assisted front service')+' · '+t(target.service?'Module removed':'Module seated'),
    t('Optics')+' · '+optics+' · '+lux.value+' lx'
  ]
  lines.push(t('Site supply')+' · '+supply,t('Documentation requested')+' · '+standard)

  const spec=lines.join('\n')
  csSummary.textContent=spec
  const body=encodeURIComponent(spec)
  el<HTMLAnchorElement>('csWhatsApp').href='https://wa.me/8618148555033?text='+body
  el<HTMLAnchorElement>('csEmail').href='mailto:manager@chipshow.com?subject='+encodeURIComponent(t('Quote and CAD request')+' · '+lines[0])+'&body='+body
}
csDrawer.onchange=updateQuote
csTrigger.addEventListener('click',()=>{
  interrupt()
  updateQuote()
  csStatus.hidden=true
  csDrawer.scrollTop=0
})
if(!Object.hasOwn(HTMLElement.prototype,'popover')){
  const setOpen=(open:boolean)=>{
    csDrawer.classList.toggle('is-open',open)
    csTrigger.setAttribute('aria-expanded',String(open))
    if(open) csDrawer.querySelector('button')!.focus()
    else csTrigger.focus({preventScroll:true})
  }
  csTrigger.setAttribute('aria-expanded','false')
  csTrigger.onclick=()=>setOpen(!csDrawer.classList.contains('is-open'))
  csDrawer.querySelector('button')!.onclick=()=>setOpen(false)
  document.addEventListener('pointerdown',event=>{
    if(csDrawer.classList.contains('is-open')&&!event.composedPath().includes(csDrawer)&&!event.composedPath().includes(csTrigger)) setOpen(false)
  })
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&csDrawer.classList.contains('is-open')) setOpen(false)
  })
}
let toastTimer:number
async function copySpec(withLink:boolean){
  const button=el(withLink?'copyBidSpec':'csDrawerCopy')
  const toast=withLink?bidToast:csStatus
  const spec=csSummary.textContent+(withLink?'\n'+canonical:'')
  const copySelection=()=>{
    const field=document.createElement('textarea')
    field.readOnly=true
    field.value=spec
    field.style.cssText='position:fixed;top:0;opacity:0'
    button.after(field)
    field.select()
    const copied=document.execCommand('copy')
    field.remove()
    button.focus({preventScroll:true})
    return copied
  }
  const copied=navigator.clipboard?.writeText
    ?await navigator.clipboard.writeText(spec).then(()=>true,copySelection):copySelection()
  bidToast.hidden=csStatus.hidden=true
  toast.textContent=copied?(withLink?t('Bid spec and link copied'):t('Bid spec copied')):t('Allow clipboard access and try again')
  toast.hidden=false
  clearTimeout(toastTimer)
  toastTimer=window.setTimeout(()=>toast.hidden=true,2400)
}
el('copyBidSpec').onclick=()=>copySpec(true)
el('csDrawerCopy').onclick=()=>copySpec(false)

addIcons()
translate(language)
for(const btn of buttons('lang')) {
  const next=btn.dataset.lang
  if(next!=='en' && next!=='zh') throw Error('Invalid language option '+next)
  btn.onclick=()=>{
    translate(next)
    if(location.protocol==='file:') return
    const url=new URL(location.href)
    url.searchParams.set('lang',next)
    history.replaceState(history.state,'',url)
  }
}
tour.onclick=()=>setTour(!touring)
document.addEventListener('click',e=>{
  if(e.target instanceof Element && e.target.closest('button:not(#tour,[data-lang],#fullscreen,#copyBidSpec)')) interrupt()
},true)
for(const btn of buttons('mode')) btn.onclick=()=>{change(btn.dataset.mode as Mode);open()}
for(const btn of buttons('view')) btn.onclick=()=>inspect(btn.dataset.view as View)
for(const btn of buttons('menu')) btn.onclick=()=>{
  const id=btn.dataset.menu!
  if(menu===id) return open()
  if(id==='layers'&&target.cut===0) change('single','cut',.83)
  const obscured=view!=='home'&&view!=='front'||target.cut>0||Math.cos(target.yaw)<.42||Math.abs(target.pitch)>.8
  if((id==='light'||id==='content')&&obscured) change(mode==='pair'?'single':mode,'front')
  open(id)
}
for(const btn of buttons('room')) btn.onclick=()=>{
  setEnvironment(btn.dataset.room==='1')
  if(target.room) change('wall','front')
  open()
}
for(const btn of buttons('content')) btn.onclick=()=>{
  setContent(Number(btn.dataset.content))
  open()
}
for(const btn of buttons('ag')) btn.onclick=()=>{
  setOptical(Number(btn.dataset.ag))
  if(mode==='pair'||view!=='front'||spin||target.yaw!==0||target.pitch!==0) change(mode==='wall'?'wall':'single','front')
}
maintain.onclick=()=>{
  change('single',target.service?'home':'service')
  open()
}
spread.oninput=()=>{
  setSpread(spread.valueAsNumber/100)
  if(view!=='cut') focus('cut')
  updateQuote()
}
el('pack').onclick=()=>{change('single');open()}
el('unpack').onclick=()=>change('single','cut',1)
lux.oninput=()=>setLight(lux.valueAsNumber)
el('spin').onclick=()=>setSpin(!spin)
el('zoomIn').onclick=()=>zoom(1.22)
el('zoomOut').onclick=()=>zoom(1/1.22)
el('reset').onclick=reset
el('fullscreen').onclick=async()=>{
  if(document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
document.onfullscreenchange=()=>{
  const fs=!!document.fullscreenElement
  el('fullscreen').innerHTML=icon(fs?'compact':'expand')
  describe('fullscreen',fs?'Exit full screen':'Full screen')
}
window.addEventListener('keydown',e=>{
  if(['Escape','0','Home','+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) interrupt()
  if(e.key==='Escape') open()
  if(e.target instanceof HTMLInputElement) return
  if(e.key==='0'||e.key==='Home') reset()
  if(e.key==='+'||e.key==='=') zoom(1.15)
  if(e.key==='-') zoom(1/1.15)
  if(e.key==='ArrowLeft') target.yaw+=.16
  if(e.key==='ArrowRight') target.yaw-=.16
  if(e.key==='ArrowUp') target.pitch=clamp(target.pitch+.12,-1.57,1.57)
  if(e.key==='ArrowDown') target.pitch=clamp(target.pitch-.12,-1.57,1.57)
})
document.addEventListener('pointerdown',e=>{
  if(e.target instanceof Element && !e.target.closest('.popover,[data-menu],[data-lang]')) open()
})
const pointers=new Map<number,T.Vector2>()
let size=1
canvas.oncontextmenu=e=>e.preventDefault()
canvas.ondblclick=reset
canvas.onwheel=e=>{e.preventDefault();interrupt();zoom(Math.exp(-clamp(e.deltaY,-200,200)*.0011))}
canvas.onpointerdown=e=>{
  interrupt()
  setSpin(false)
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,new T.Vector2(e.clientX,e.clientY))
}
canvas.onlostpointercapture=e=>pointers.delete(e.pointerId)
canvas.onpointermove=e=>{
  const prev=pointers.get(e.pointerId)
  if(!prev) return
  const cur=new T.Vector2(e.clientX,e.clientY),dx=cur.x-prev.x,dy=cur.y-prev.y
  if(pointers.size===2){
    const other=[...pointers.values()].find(p=>p!==prev)!
    if(cur.distanceTo(other)>2 && prev.distanceTo(other)>2) zoom(cur.distanceTo(other)/prev.distanceTo(other))
  } else if(e.buttons===2||e.shiftKey) {
    const shift=new T.Vector3(-dx,dy,0).applyQuaternion(camera.quaternion).multiplyScalar(size/height)
    target.x+=shift.x
    target.y+=shift.y
    target.z+=shift.z
  } else {
    target.yaw-=dx*.006
    target.pitch=clamp(target.pitch+dy*.006,-Math.PI/2,Math.PI/2)
  }
  prev.copy(cur)
}
window.addEventListener('resize',resize)
resize()
let last=performance.now(),seconds=0
const center=new T.Vector3(),up=new T.Vector3(),point=new T.Vector3()
function anchor(tag:HTMLElement,x:number,y:number,z:number,rise:number) {
  point.set(x,y,z).applyMatrix4(main.matrixWorld).project(camera)
  tag.style.left=((point.x+1)*width/2)+'px'
  tag.style.top=((1-point.y)*height/2-rise)+'px'
}
function annotate() {
  const c=live.cut
  const show=c>(width<760?.61:.36) && Math.abs(Math.sin(live.yaw))>.5 && Math.abs(live.pitch)<1.12
  el('labels').hidden=!show
  if(show) labels.forEach((tag,i)=>{
    const z=(2-i)*207*c+[34,32,22,17,-12][i]
    anchor(tag,0,240,z,21+(width<800||c<.67?i%2*29:0))
  })
  const split=screen.u.optical.value===2 && Math.cos(live.yaw-.54*live.pair)>.35 && c<.02 && live.service<.03
  el('optics').hidden=!split
  if(split) {
    const x=lerp(160,640,live.wall),y=lerp(230,705,live.wall)
    anchor(gloss,320*live.wall-x,y,36,-42)
    anchor(matte,320*live.wall+x,y,36,-42)
  }
}
function frame(now:number) {
  const dt=clamp((now-last)*.001,0,.1)
  last=now
  if(!reduced.matches) seconds+=dt
  if(touring) advanceTour(dt)
  if(spin) target.yaw+=dt*.31
  for(const k of Object.keys(live) as (keyof typeof live)[]) {
    if(!reduced.matches && target[k]>0) {
      if(k==='service' && (live.cut>.004 || live.wall>.15)) continue
      if((k==='cut'||k==='wall'||k==='pair') && live.service>.2) continue
    }
    const rate=touring?(k==='wall'?2.6:4.4):k==='wall'?4.5:k==='pair'?5.2:9
    const delta=target[k]-live[k]
    if(k==='service'&&!reduced.matches) live[k]+=clamp(delta,-dt*.72,dt*.72)
    else live[k]=reduced.matches || Math.abs(delta)<.0003?target[k]:T.MathUtils.damp(live[k],target[k],rate,dt)
  }
  const {yaw,pitch,pair,wall,room,service,cut}=live
  meeting.background.visible=room>0
  meeting.background.material.uniforms.opacity.value=room
  const aspect=width/height,portrait=1-smoothstep(aspect,.5,1.03)
  const side=Math.abs(Math.sin(yaw))
  const edgeOn=side*(1-cut)
  const arc=side*side*pair*212+Math.max(0,Math.abs(Math.sin(pitch))-.23)*245
  const base=lerp(829+edgeOn*85+cut*283,lerp(962,956,portrait),pair)*Math.max(1,Math.min(1.17,730/height))
  const wide=lerp(980+545*cut,lerp(1515,1000,portrait),pair)
  const dist=lerp(Math.max(base+arc,wide/aspect),Math.max(442,735/aspect),smoothstep(service,.05,1))
  const whole=Math.max(2425+side*255+Math.abs(Math.sin(pitch))*520,3180/aspect)*(1+room*lerp(.385,.22,portrait))
  size=lerp(dist,whole,wall)/live.zoom
  const radius=size*.5/Math.tan(T.MathUtils.degToRad(camera.fov*.5))
  camera.near=Math.max(8,.044*radius)
  camera.view!.offsetY=-height*lerp(width<=900 && height>570?.035:.028,.005,room*portrait)
  camera.updateProjectionMatrix()
  center.set(live.x+service*112,live.y-32*cut,live.z+service*123)
  camera.position.setFromSphericalCoords(radius,Math.PI/2-pitch,yaw).add(center)
  up.set(-Math.sin(yaw)*Math.sin(pitch),Math.cos(pitch),-Math.cos(yaw)*Math.sin(pitch))
  camera.up.copy(up)
  camera.lookAt(center)
  illuminate(screen.u.illumination.value,room)
  update(seconds,pair,wall,cut,service,room,camera,portrait)
  renderer.clear()
  renderer.render(scene,camera)
  annotate()
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
