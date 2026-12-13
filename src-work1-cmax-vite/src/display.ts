import * as T from 'three'
import { canvas } from './solids'
import {language,t} from './locale'

import waveUrl from './Lightwaves.webp?inline'

const waveTexture=await new T.TextureLoader().loadAsync(waveUrl)
waveTexture.anisotropy=4

function drawReport(c:CanvasRenderingContext2D,wall:boolean,lux:number,time:number) {
  const w=c.canvas.width, h=wall?720:960, scale=w/h
  c.setTransform(1,0,0,c.canvas.height/h,0,0)
  c.fillStyle='#061528'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#1e354c'
  c.lineWidth=1
  for(let i=0;i<40;i++) {
    c.beginPath()
    c.moveTo(i*40,0); c.lineTo(i*40,h)
    c.moveTo(0,i*40); c.lineTo(w,i*40)
    c.stroke()
  }
  c.fillStyle='#f5fbff'
  c.font='bold 54px Arial'
  c.fillText('C-MAX-A    /    COB',68,110)
  c.fillStyle='#3ff2c1'
  c.font='26px monospace'
  c.fillText(wall?'2560 × 1440 mm     4 × 3':'640 × 480 × 70 mm',68,163)
  c.fillText('CHIPSHOW',w-202,103)
  const series=[[t('WIDTH'),wall?'2560':'640','mm'],[t('HEIGHT'),wall?'1440':'480','mm'],[t('AMBIENT'),String(lux),'lx']]
  series.forEach(([key,value,unit],i)=>{
    const x=70+i*(w-84)/3
    c.font='23px monospace'
    c.fillStyle='#87a4bf'
    c.fillText(key,x,258)
    c.fillStyle='#fff'
    c.font='bold 70px Arial'
    c.fillText(value,x,344)
    c.font='25px monospace'
    c.fillStyle='#3ff2c1'
    c.fillText(unit,x,385)
  })
  for(let i=0;i<26;i++) {
    c.beginPath()
    for(let x=0;x<w;x+=4) {
      const t=x/w
      const y=h*(.73+.09*Math.sin(t*7-time+i*.078)+.06*Math.cos(t*12+time))+i*2
      c.lineTo(x,y)
    }
    c.strokeStyle='hsl('+(168+i*2.6)+',90%,60%)'
    c.lineWidth=2/scale
    c.stroke()
  }
  c.fillStyle='#89b2cd'
  c.font='24px monospace'
  c.fillText(t('DISPLAY RATIO')+'   '+(wall?'16 : 9':'4 : 3'),66,h-44)
}

const vertex=`
  varying vec2 vUv;
  varying vec3 ray;
  void main(){
    vec4 v = modelMatrix * vec4(position,1.);
    ray = (cameraPosition - v.xyz) * mat3(modelMatrix);
    vUv=uv;
    gl_Position = projectionMatrix * viewMatrix * v;
  }
`
const fragment=`
  uniform sampler2D artwork,report;
  uniform vec2 tile, part;
  uniform float time, wall, illumination, optical, content, spread, tool, room, service;
  varying vec2 vUv;
  varying vec3 ray;

  float box(vec2 p, vec2 b,float r) {
    vec2 q=abs(p)-b;
    return 1.-smoothstep(-r,r,max(q.x,q.y));
  }
  void main(){
    vec2 local=(part+vUv)/vec2(2.,3.);
    vec2 uv=mix(local,(tile+local)/vec2(4.,3.),wall);
    vec2 view=normalize(ray).xy;
    vec2 st=uv*vec2(mix(1.,1.33333,wall),1.);
    vec3 col;
    if(content<.5) {
      vec2 q=uv;
      float w=sin(4.8*q.x+time*.36+1.6*q.y);
      q.y += (.052*w+.026*cos(8.*q.x-2.*q.y+time*.51))*sin(q.y*3.1416);
      q.x += .037*sin(4.5*q.y+time*.27)*sin(q.x*3.1416);
      col=texture2D(artwork,q).rgb;
      float glow=pow(max(0.,sin(time*.48-6.*q.x+q.y*3.)),7.);
      col*=vec3(.99,1.01,1.03)+glow*.21;
    } else if(content<1.5) {
      vec2 pixel=st*vec2(48.,36.);
      vec2 pt=fract(pixel);
      float sub=fract(pixel.x*3.);
      vec3 rgb=vec3(pt.x<1./3.,pt.x>=1./3. && pt.x<2./3.,pt.x>=2./3.);
      col=vec3(.026)+rgb*box(vec2(sub,pt.y)-.5,vec2(.37,.39),.067);
      vec2 grid=fract(pixel/6.);
      col+=.6*(1.-smoothstep(0.,.016,min(grid.x,grid.y)));
      col+=.1*exp(-90.*abs(fract(time*.12)-uv.y));
    } else if(content<2.5) col=texture2D(report,uv).rgb;
    else col=vec3(.008,.012,.022);

    vec2 grid=local*vec2(512.,384.);
    float detail=1.-smoothstep(.12,.5,max(fwidth(grid.x),fwidth(grid.y)));
    vec2 cell=fract(grid)-.5;
    float dotMask=box(cell,vec2(.41),.074);
    float led=mix(.69,dotMask,detail);
    vec3 substrate=vec3(.042,.051,.066)+led*vec3(.22,.25,.28);
    vec2 diodes=fract(local*vec2(100.,75.));
    substrate+=.13*box(diodes-.5,vec2(.26,.21),.15);
    col=mix(col,col*.37+vec3(.023,.037,.05),service);
    col=mix(col,vec3(.054,.065,.086)+led*.028,tool);
    col=mix(col,substrate,smoothstep(0.,.48,spread)*.94);
    col*=mix(1.,.73+.31*dotMask,detail);
    vec2 p=(uv-.5)*vec2(1.33,.96)-view*.84;
    p.x+=.27*p.y;
    vec2 source=p-vec2(-.23,.25);
    float broad=exp(-4.4*dot(source,source));
    float window=box(source,vec2(.37,.55),.055);
    float frames=smoothstep(.024,.07,abs(fract((source.x+.37)*4.14)-.5));
    float gloss=optical<.5?0.:optical<1.5?1.:step(uv.x,.5);
    float lux=illumination/500.;
    float glint=mix(.053*broad,window*(.31+.22*frames)+.06*broad,gloss);
    float spec=lux*(glint+.023+.05*room*broad)+.078*pow(1.-abs(normalize(ray).z),2.);
    col=mix(col,vec3(.86,.94,1.),spec);
    if(optical>1.5) col=mix(col,vec3(1.),1.-smoothstep(0.,fwidth(uv.x)*1.35,abs(uv.x-.5)));
    if(tool>0.) {
      vec2 d=(vUv-.5)*vec2(320.,160.);
      d.x=abs(d.x)-87.;
      col*=1.-.72*tool*(1.-smoothstep(53.,64.,length(d)));
    }
    gl_FragColor=vec4(col,1.);
  }
`

export function display() {
  const reportCtx=canvas(1280,960)
  const chart=new T.CanvasTexture(reportCtx.canvas)
  chart.generateMipmaps=false
  chart.minFilter=T.LinearFilter
  const artwork=waveTexture
  const u={
    artwork:{value:artwork},report:{value:chart},time:{value:0},wall:{value:0},illumination:{value:220},
    optical:{value:0},content:{value:0},spread:{value:0},room:{value:0},service:{value:0},
  }
  const geometry=new T.PlaneGeometry(320,160)
  const suction={value:0}
  const panel=(tx:number,ty:number,ix:number,iy:number,movable:boolean)=>{
    const uniforms={...u,tile:{value:new T.Vector2(tx,ty)},part:{value:new T.Vector2(ix,iy)},tool:movable?suction:{value:0}}
    const screen=new T.Mesh(geometry,new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment}))
    screen.position.z=35
    screen.renderOrder=-2
    return screen
  }
  let last=-1,previousLux=-1,previousWall=false,previousLanguage=language
  function update(t:number) {
    u.time.value=t
    const wall=u.wall.value>.5
    if(u.content.value!==2 || (t-last<.083 && previousLux===u.illumination.value && previousWall===wall && previousLanguage===language)) return
    previousLanguage=language
    previousLux=u.illumination.value
    previousWall=wall
    drawReport(reportCtx,wall,u.illumination.value,t)
    chart.needsUpdate=true
    last=t
  }
  return {u,panel,update,suction}
}
