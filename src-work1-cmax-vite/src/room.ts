import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {canvas,texture} from './solids'

function randomSource() {
  let state=347
  return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
}

function paneling(wood:boolean) {
  const c=canvas(1536,1024),rand=randomSource()
  const base=c.createLinearGradient(0,0,0,1024)
  const stops=wood?['#291d1a','#84604a','#634736','#36271f']:['#403e3e','#8a8480','#5c5a57','#323336']
  stops.forEach((col,i)=>base.addColorStop([0,.18,.62,1][i],col))
  c.fillStyle=base
  c.fillRect(0,0,1536,1024)
  if(wood) for(let x=0;x<1536;x+=2) {
    c.fillStyle='rgba(41,21,12,'+rand()*.29+')'
    c.fillRect(x,0,1+rand()*4,1024)
  }
  for(let i=0;i<15500;i++) {
    c.fillStyle=rand()>.5?'#2015170d':'#fff6d80c'
    const x=rand()*1536,y=rand()*1024
    if(wood) c.fillRect(x,y,rand()*2,rand()*240)
    else c.fillRect(x,y,rand()*22,rand()*3)
  }
  if(!wood) {
    for(const x of [175,768,1361]) {
      const g=c.createRadialGradient(x,14,12,x,14,435)
      g.addColorStop(0,'#fff1cab0')
      g.addColorStop(.25,'#fff0d475')
      g.addColorStop(1,'#fff9dd00')
      c.fillStyle=g
      c.fillRect(x-437,0,874,456)
    }
    for(let i=1;i<6;i++) {
      c.fillStyle='#302e2e99'
      c.fillRect(256*i,0,2,1024)
      c.fillStyle='#ffffff33'
      c.fillRect(256*i+2,0,1,1024)
    }

  }
  return texture(c)
}

function skyline() {
  const c=canvas(1792,1024),rand=randomSource()
  const sky=c.createLinearGradient(0,0,0,1024)
  sky.addColorStop(0,'#62819f');sky.addColorStop(.5,'#f8f8ee');sky.addColorStop(1,'#8998a4')
  c.fillStyle=sky
  c.fillRect(0,0,1792,1024)
  for(let k=0;k<4;k++) {
    for(let i=0;i<36;i++){
      const x=rand()*1792,w=20+rand()*(k+1)*33,y=280+rand()*430+k*75
      c.fillStyle=['#c0cbd3','#aebfcd','#738ca2','#526376'][k]
      c.fillRect(x,y,w,1024-y)
      c.fillStyle='#ffffff33'
      c.fillRect(x,y,w*.42,1024-y)
      for(let t=y+8;t<1024;t+=8+k) {
        c.fillStyle=rand()>.95?'#ffe2a4':'#23395077'
        c.fillRect(x,t,w,3)
      }
      c.fillStyle='#c5dcf244'
      for(let h=x+2;h<x+w;h+=9) c.fillRect(h,y,3,1024-y)
    }
  }
  const haze=c.createLinearGradient(0,0,0,1024)
  haze.addColorStop(0,'#78849233');haze.addColorStop(.55,'#ebf2fc72');haze.addColorStop(1,'#1b354b9b')
  c.fillStyle=haze
  c.fillRect(0,0,1792,1024)
  return texture(c)
}

function tableGrain() {
  const c=canvas(1024,1536),rand=randomSource()
  const g=c.createLinearGradient(0,0,1024,0)
  for(const [i,v] of ['#332a25','#987660','#553d31','#9d7961','#30251f'].entries()) g.addColorStop(i/4,v)
  c.fillStyle=g
  c.fillRect(0,0,1024,1536)
  for(let i=0;i<9300;i++) {
    c.fillStyle=rand()>.32?'#2713081e':'#edbc9119'
    c.fillRect(rand()*1024,rand()*1536,rand()*2,330*rand())
  }
  return texture(c)
}

export function boardroom(scene:T.Scene) {
  const room=new T.Scene(), lens=new T.PerspectiveCamera(47,1,50,26000)
  const backdrop=new T.WebGLRenderTarget(1,1,{samples:4})
  backdrop.texture.colorSpace=T.SRGBColorSpace
  // Fade the room at the far plane, behind the cabinet and its contact shadows.
  const background=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{room:{value:backdrop.texture},opacity:{value:0}},
    vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`varying vec2 v;uniform sampler2D room;uniform float opacity;
      void main(){
        gl_FragColor=vec4(texture2D(room,v).rgb,opacity);
        #include <colorspace_fragment>
      }`
  }))
  background.frustumCulled=false
  background.renderOrder=-10
  scene.add(background)
  const warm=new T.DirectionalLight(0xffdeb2,1.84)
  warm.position.set(2,5,1)
  const cool=new T.DirectionalLight(0xe2ecff,2.13)
  cool.position.set(-4,2,-2)
  room.add(warm,cool,new T.HemisphereLight(0xfff1dc,0x948985,1.67))
  const walnut=paneling(true)
  const black=new T.MeshStandardMaterial({color:0x171820,metalness:.43,roughness:.47})
  const brass=new T.MeshStandardMaterial({color:0xb6a086,metalness:.85,roughness:.24})
  const leather=new T.MeshStandardMaterial({color:0x282932,roughness:.44})
  const strip=new T.MeshBasicMaterial({color:0xffe6b8})
  const wood=new T.MeshStandardMaterial({map:walnut,roughness:.64})
  const ceiling=new T.MeshStandardMaterial({color:0x938b80,roughness:.68})
  const box=new T.BoxGeometry()
  function block(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=0) {
    const object=new T.Mesh(r?new RoundedBoxGeometry(w,h,d,3,r):box,m)
    if(!r) object.scale.set(w,h,d)
    object.position.set(x,y,z)
    room.add(object)
    return object
  }
  block(black,0,0,-198,20000,6400,130)
  block(wood,0,0,-117,4880,2880,30)
  block(new T.MeshBasicMaterial({map:paneling(false)}),0,-20,-80,3420,2800,40)
  block(ceiling,0,1460,2400,6500,50,5100)
  block(black,0,-1470,2400,6500,120,5100)
  block(strip,0,1397,-46,4800,13,12)
  block(strip,0,-1297,-59,4840,7,20)
  block(wood,2445,0,2220,100,2880,4660)
  block(black,2390,0,1620,21,2840,24)
  block(black,2390,0,3200,21,2840,24)
  for(const sign of [-1,1]) {
    block(brass,1712*sign,0,-50,18,2810,46)
    block(strip,1727*sign,0,-60,9,2785,35)
    for(let i=0;i<19;i++) block(wood,sign*(1754+i*35),0,-58,22,2812,100)
    block(black,sign*2330,0,-36,18,2825,180)
    block(strip,sign*2372,1381,1940,12,16,4020)
    block(black,sign*1490,1428,2280,120,40,4520)
    block(strip,sign*1490,1400,2280,59,19,4490)
    block(brass,sign*1510,-1002,11,8,440,10)
  }
  const sky=new T.MeshBasicMaterial({map:skyline()})
  block(sky,-2415,0,2220,15,2870,4700)
  for(let j=0;j<7;j++) block(black,-2370,0,j*810,90,2980,36)
  block(black,-2370,465,2200,75,27,4650)
  block(black,-2370,-840,2200,75,27,4650)
  for(let j=0;j<15;j++) block(black,-2380,1317-j*39,2200,73,6,4600)
  block(black,0,-1030,85,3820,440,280,22)
  block(wood,0,-1026,228,3810,403,27)
  block(brass,0,-816,219,3820,10,46)
  for(let i=-2;i<=2;i++) block(black,750*i,-1026,245,4,410,4)
  block(black,0,-769,128,510,62,102,26)
  block(brass,0,-758,181,284,5,4)
  const grain=tableGrain()
  const top=new T.MeshStandardMaterial({map:grain,roughness:.34,metalness:.21})
  block(black,0,-769,2880,1720,80,4160,35)
  block(brass,0,-728,2880,1715,12,4160,5)
  block(top,0,-705,2880,1750,42,4190,19)
  block(black,0,-682,2880,242,8,4150)
  block(brass,0,-676,2880,204,4,4124)
  block(black,0,-671,2880,192,8,4116)
  for(const s of [-1,1]) for(let i=0;i<4;i++) {
    const z=1125+i*710,x=s*1140
    block(leather,x,-996,z,590,146,508,60)
    block(brass,x+s*270,-738,z,79,661,551,37).rotation.z=-s*.12
    block(leather,x+s*250,-725,z,123,697,565,54).rotation.z=-s*.12
    block(leather,x+s*178,-581,z,93,309,507,43).rotation.z=-s*.12
    for(const t of [-1,1]) {
      block(brass,x,-832,z+t*265,315,32,28,13)
      block(black,x,-735,z+t*265,376,42,51,18)
    }
    block(black,s*612,-678,z,302,8,401,4).rotation.y=s*.085
    block(brass,s*568,-672,z-104,148,6,8).rotation.y=s*.085
    block(black,s*237,-671,z,95,19,203,9)
    block(black,s*237,-608,z-28,8,150,8).rotation.x=-.44
    block(black,s*237,-536,z-61,22,50,22,10).rotation.x=-.44
  }
  function render(renderer:T.WebGLRenderer,aspect:number,light:number) {
    const w=Math.min(renderer.domElement.width,1920)
    backdrop.setSize(w,Math.round(w/aspect))
    lens.aspect=aspect
    lens.position.set(0,392,3890*Math.max(1,1/aspect))
    lens.lookAt(0,38,0)
    lens.updateProjectionMatrix()
    cool.intensity=.71+light*.0046
    warm.intensity=1.56+light*.002
    renderer.setRenderTarget(backdrop)
    renderer.clear()
    renderer.render(room,lens)
    renderer.setRenderTarget(null)
  }
  return {render,background}
}
