import * as T from 'three'
import {cabinet} from './casting'
import {display} from './display'
import {moduleLayers,puller} from './service'
import {contact} from './stage'

const {smoothstep,lerp}=T.MathUtils
export type Mode='pair'|'single'|'wall'
export type View='home'|'front'|'back'|'side'|'top'|'service'|'cut'
export function buildModel(scene:T.Scene) {
  const main=new T.Group()
  const shell=cabinet()
  const screen=display()
  const {tray,layers}=moduleLayers()
  const tool=puller()
  const other=new T.Group()
  const copy=shell.clone()
  const cover=new T.Mesh(new T.BoxGeometry(639.8,479.8,20),new T.MeshStandardMaterial({color:0x141a21,roughness:.42}))
  cover.position.z=24
  other.add(copy,cover)
  const twin=other.clone()
  for(let y=0;y<3;y++) for(let x=0;x<2;x++) {
    const face=screen.panel(1,1,x,y,false)
    face.position.set(x*320-160,y*160-160,35)
    twin.add(face)
  }
  const modules:T.Group[][]=[], rearTrays=new T.Group()
  const serviceModule=new T.Group()
  const wallTiles:{root:T.Group,x:number,y:number}[]=[]
  const mainShadow=contact(640,480,true,screen.u.artwork.value)
  const twinShadow=contact(640,480,false,screen.u.artwork.value)
  const wallShadow=contact(2560,1440,true,screen.u.artwork.value)
  const shadows=Array.from({length:4},()=>contact(640,480,false,screen.u.artwork.value))
  const wall=new T.Group()
  const mount=new T.Mesh(new T.PlaneGeometry(2816,1696),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{opacity:{value:0}},
    vertexShader:`varying vec2 v;
    void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v; uniform float opacity;
    void main(){
      vec2 q=max(abs((v-.5)*vec2(2816.,1696.))-vec2(1280.,720.),0.);
      gl_FragColor=vec4(.03,.02,.015,opacity*exp(-.025*length(q)));
    }`
  }))
  mount.position.set(3,-18,-55)
  twin.add(twinShadow)
  main.add(mainShadow,...shadows,shell,rearTrays,serviceModule)
  scene.add(main,twin,wall,wallShadow,mount)
  for(let j=0;j<3;j++) for(let i=0;i<2;i++) {
    const moving=i===1 && j===1
    const seat=tray.clone()
    const x=i*320-160,y=j*160-160
    seat.position.set(x,y,0)
    rearTrays.add(seat)
    const parts=layers.map(layer=>layer.clone())
    const face=screen.panel(1,1,i,j,moving)
    parts[1].add(face)
    if(moving) {
      serviceModule.position.set(x,y,0)
      serviceModule.add(...parts,tool)
    } else {
      for(const piece of parts) piece.position.set(x,y,0)
      main.add(...parts)
    }
    modules.push(parts)
  }
  for(let j=0;j<3;j++) for(let i=0;i<4;i++) {
    if(i===1 && j===1) continue
    const root=other.clone()
    for(let y=0;y<3;y++) for(let x=0;x<2;x++) {
      const plane=screen.panel(i,j,x,y,false)
      plane.position.x=x*320-160
      plane.position.y=y*160-160
      root.add(plane)
    }
    wallTiles.push({root,x:i-1.5,y:j-1})
    wall.add(root)
  }

  function update(t:number,pair:number,full:number,spread:number,service:number,room:number,camera:T.Camera,portrait:number) {
    screen.update(t)
    const out=smoothstep(service,.27,.92), turn=smoothstep(service,.62,1)
    const together=smoothstep(full,.4,1)
    main.position.set(lerp(270,140,portrait)*pair-320*full,(10-64*portrait)*pair,84*pair)
    main.rotation.y=.54*pair
    twin.visible=pair>.001
    twin.position.set(-lerp(265,128,portrait)*pair,180*portrait*pair,-64-260*(1-pair))
    twin.scale.setScalar(pair)
    twin.rotation.y=Math.PI+.565*pair
    wall.visible=full>.001
    for(const {root,x,y} of wallTiles) {
      const phase=smoothstep(full,.035+(Math.abs(x)+Math.abs(y))*.075,.86+Math.abs(y)*.1)
      root.visible=phase>.001
      root.scale.setScalar(phase)
      root.position.set(640*x*(1.47-.47*phase),480*y*(1.65-.65*phase),-700*(1-phase))
      root.rotation.y=(1-phase)*x*-.24
    }
    const normalCamera=camera.position.z/camera.position.length()
    mount.visible=room>.01 && full>.86 && normalCamera>.96
    mount.material.uniforms.opacity.value=room*.54*smoothstep(full,.86,1)*smoothstep(normalCamera,.96,1)
    const ref=screen.u
    ref.wall.value=together
    ref.room.value=room
    ref.service.value=smoothstep(service,.08,.52)
    ref.spread.value=spread
    const distance=spread*207
    shell.position.z=rearTrays.position.z=-2*distance
    rearTrays.visible=spread>.001||service>.001
    for(const seat of rearTrays.children) seat.visible=spread>.001 || seat.position.x>0 && seat.position.y===0
    serviceModule.position.set(160-45*turn,13*turn,262*out)
    serviceModule.rotation.set(-.1*turn,-.35*turn,-.068*turn)
    tool.visible=service>.001
    tool.position.set(0,0,35+137*(1-smoothstep(service,0,.28)))
    tool.scale.setScalar(smoothstep(service,0,.13))
    screen.suction.value=smoothstep(service,.19,.29)
    for(const pieces of modules) {
      for(let i=0;i<4;i++) {
        pieces[i].position.z=(2-i)*distance
        pieces[i].visible=i===0 ? spread>.002 : i===1||spread>.001||service>.001&&pieces[i].parent===serviceModule
      }
    }
    const floor=smoothstep(camera.position.y,-228,9)*(1-room)
    mainShadow.visible=full<.999 && room<.999
    mainShadow.position.z=-2*distance
    mainShadow.material.uniforms.opacity.value=floor*(1-together)
    mainShadow.material.uniforms.front.value=ref.content.value===0 && spread===0 ? 1:0
    twinShadow.material.uniforms.opacity.value=floor*pair
    wallShadow.visible=full>.001 && room<.999
    wallShadow.material.uniforms.opacity.value=together*floor
    wallShadow.material.uniforms.front.value=ref.content.value===0?1:0
    shadows.forEach((s,i)=>{
      s.visible=spread>.001 && room<.999
      s.position.z=(2-i)*distance+22
      s.material.uniforms.opacity.value=.58*floor*smoothstep(spread,0,.5)
    })
  }
  return {screen,update,main}
}
