import * as T from 'three'
import {lighting} from './finish'

export function studio(scene:T.Scene) {
  const key=new T.DirectionalLight(0xfff9ef,2)
  key.position.set(-5,8,-3)
  const fill=new T.DirectionalLight(0xd6e7ff,1.38)
  fill.position.set(5,3,4)
  const edge=new T.DirectionalLight(0xecf6ff,2.1)
  edge.position.set(1,-2,-6)
  const box=new T.PointLight(0xe6f4ff,5e5,1650,2)
  box.position.set(-155,370,447)
  const hemi=new T.HemisphereLight(0xf2f7ff,0xdddfe9,.54)
  scene.add(key,fill,edge,box,hemi)
  return (lux:number,room:number)=>{
    const energy=(.70+lux*.0012)*(1-room*.14)
    lighting(lux,room)
    key.intensity=energy*1.69
    edge.intensity=energy*1.25
    fill.intensity=energy*1.13
    hemi.intensity=energy*1.67
    box.intensity=energy*8.1e5
  }
}

const shadowPlane=new T.PlaneGeometry(1,1)
export function contact(w:number,h:number,face:boolean,art:T.Texture) {
  const surface=new T.Mesh(shadowPlane,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{opacity:{value:1},art:{value:art},front:{value:face?1:0}},
    vertexShader:`varying vec2 coord;
      void main(){ coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      uniform float opacity,front;
      uniform sampler2D art;
      varying vec2 coord;
      void main() {
        vec2 p=(coord-.5)*vec2(1.78,.91);
        float drop=exp(-6.*pow(abs(p.x*.98),4.)-18.*pow(abs(p.y-.05),2.));
        float soft=exp(-125.*pow(max(abs(p.x)-.407,0.),2.)-124.*p.y*p.y);
        float hard=exp(-800.*pow(max(abs(p.x)-.459,0.),2.)-1370.*p.y*p.y);
        float core=exp(-4000.*pow(max(abs(p.x)-.477,0.),2.)-3900.*p.y*p.y);
        float a=.16*drop+.25*soft+.32*hard+.265*core;
        float bleed=front*exp(-130.*pow(max(abs(p.x)-.397,0.),2.)-47.*pow(abs(p.y+.078),2.))*smoothstep(.012,.08,-p.y);
        vec3 color=mix(vec3(.055,.094,.145),texture2D(art,vec2(p.x+.5,-p.y),6.).rgb,bleed*.82);
        gl_FragColor=vec4(color,(a+.11*bleed)*opacity);
      }`
  }))
  surface.rotation.x=-Math.PI/2
  surface.scale.set(w*1.78,w*.91,1)
  surface.position.y=-h/2-.4
  return surface
}
