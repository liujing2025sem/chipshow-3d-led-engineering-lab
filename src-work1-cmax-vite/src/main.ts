import './style.css'
import * as T from 'three'
import {addIcons,icon} from './icons'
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
const meeting=boardroom()
const {clamp,lerp,smoothstep}=T.MathUtils
const labels=layerNames.map(name=>{
  const span=document.createElement('span')
  span.textContent=name
  el('labels').append(span)
  return span
})
const [gloss,matte]=el('optics').querySelectorAll('span')
const spread=el<HTMLInputElement>('spread'),lux=el<HTMLInputElement>('lux')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const target={yaw:0,pitch:.165,zoom:1,x:0,y:0,z:0,pair:1,wall:0,cut:0,service:0,room:0}
const live={...target}
let mode:Mode='pair',view:View='home',spin=false,menu='',width=0,height=0
const poses:Record<View,number[]>={
  home:[-.54,.19],front:[0,0],back:[Math.PI,0],side:[Math.PI/2,0],top:[0,Math.PI/2],
  service:[.73,.205],cut:[1.13,.24]
}
function stopSpin(){
  spin=false
  el('spin').setAttribute('aria-pressed','false')
}
function focus(next:View) {
  stopSpin()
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
function change(next:Mode,angle:View='home',fraction=0) {
  mode=next
  el('studio').classList.toggle('compact',next!=='pair')
  el('studio').classList.toggle('macro',angle==='service')
  target.pair=Number(next==='pair')
  target.wall=Number(next==='wall')
  target.service=Number(angle==='service')
  target.cut=fraction
  focus(angle)
  mark('mode',mode)
  spread.value=String(Math.round(fraction*100))
  el('percent').textContent=spread.value+'%'
  el('dimensions').textContent=mode==='wall'?'2560 × 1440 mm   ·   16:9':'640 × 480 × 70 mm'
  el('maintain').setAttribute('aria-pressed',String(angle==='service'))
  el('maintain').querySelector('span')!.textContent=angle==='service'?'装回模组':'前维护'
  document.querySelector('[data-menu="layers"]')!.classList.toggle('selected',fraction>0)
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
  if(target.room) scene.background=meeting(renderer,camera.aspect,lux.valueAsNumber)
  const shift=width<=760 && height>570?.038:.009
  camera.setViewOffset(width,height,0,-height*shift,width,height)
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
addIcons()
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
  const key=btn.dataset.room!
  mark('room',key)
  target.room=Number(key)
  el('studio').classList.toggle('room',!!target.room)
  el('place').textContent=btn.textContent
  el('environment').querySelector('svg')!.outerHTML=icon(key==='0'?'studio':'room')
  scene.background=target.room?meeting(renderer,camera.aspect,lux.valueAsNumber):null
  if(target.room) change('wall','front')
  open()
}
for(const btn of buttons('content')) btn.onclick=()=>{
  const index=btn.dataset.content!
  mark('content',index)
  el('swatch').className=['wave','test','specs','black'][Number(index)]
  screen.u.content.value=Number(index)
  open()
}
for(const btn of buttons('ag')) btn.onclick=()=>{
  const optical=btn.dataset.ag!
  screen.u.optical.value=Number(optical)
  mark('ag',optical)
  if(mode==='pair'||view!=='front'||spin||target.yaw!==0||target.pitch!==0) change(mode==='wall'?'wall':'single','front')
}
el('maintain').onclick=()=>{
  change('single',target.service?'home':'service')
  open()
}
spread.oninput=()=>{
  const fraction=spread.valueAsNumber/100
  target.cut=fraction
  if(view!=='cut') focus('cut')
  el('percent').textContent=spread.value+'%'
  document.querySelector('[data-menu="layers"]')!.classList.toggle('selected',fraction>0)
}
el('pack').onclick=()=>{change('single');open()}
el('unpack').onclick=()=>change('single','cut',1)
lux.oninput=()=>{
  screen.u.illumination.value=lux.valueAsNumber
  if(target.room) scene.background=meeting(renderer,camera.aspect,lux.valueAsNumber)
  el('reading').textContent=lux.value+' lx'
}
el('spin').onclick=()=>{
  spin=!spin
  el('spin').setAttribute('aria-pressed',String(spin))
}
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
  el('fullscreen').title=fs?'退出全屏':'全屏'
  el('fullscreen').setAttribute('aria-label',el('fullscreen').title)
}
window.addEventListener('keydown',e=>{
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
  if(e.target instanceof Element && !e.target.closest('.popover,[data-menu]')) open()
})
const pointers=new Map<number,T.Vector2>()
let size=1
canvas.oncontextmenu=e=>e.preventDefault()
canvas.ondblclick=reset
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-200,200)*.0011))}
canvas.onpointerdown=e=>{
  stopSpin()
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
  if(spin) target.yaw+=dt*.31
  for(const k of Object.keys(live) as (keyof typeof live)[]) {
    if(!reduced.matches && target[k]>0) {
      if(k==='service' && (live.cut>.004 || live.wall>.15)) continue
      if((k==='cut'||k==='wall'||k==='pair') && live.service>.2) continue
    }
    const rate=k==='wall'?4.5:k==='pair'?5.2:9
    const delta=target[k]-live[k]
    if(k==='service'&&!reduced.matches) live[k]+=clamp(delta,-dt*.72,dt*.72)
    else live[k]=reduced.matches || Math.abs(delta)<.0003?target[k]:T.MathUtils.damp(live[k],target[k],rate,dt)
  }
  const {yaw,pitch,pair,wall,room,service,cut}=live
  const aspect=width/height,portrait=1-smoothstep(aspect,.5,1.03)
  const side=Math.abs(Math.sin(yaw))
  const edgeOn=side*(1-cut)
  const arc=side*side*pair*212+Math.max(0,Math.abs(Math.sin(pitch))-.23)*245
  const base=lerp(829+edgeOn*85+cut*283,lerp(962,956,portrait),pair)*Math.max(1,Math.min(1.17,730/height))
  const wide=lerp(980+545*cut,lerp(1515,1000,portrait),pair)
  const dist=lerp(Math.max(base+arc,wide/aspect),Math.max(442,735/aspect),smoothstep(service,.05,1))
  const whole=Math.max(2425+side*255+Math.abs(Math.sin(pitch))*520,3180/aspect)*(1+room*.385)
  size=lerp(dist,whole,wall)/live.zoom
  const radius=size*.5/Math.tan(T.MathUtils.degToRad(camera.fov*.5))
  camera.near=Math.max(8,.044*radius)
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
