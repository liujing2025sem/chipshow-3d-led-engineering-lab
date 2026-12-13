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
        // Keep a narrow contact seam, with a wider, offset penumbra and no
        // hard cutoff at the outer edge of the floor plane.
        float x2=p.x*p.x;
        float drop=exp(-6.8*x2*x2-17.*(p.y-.055)*(p.y-.055));
        vec3 edge=max(abs(p.x)-vec3(.399,.457,.48),0.);
        vec3 shadow=exp(-vec3(95.,580.,3550.)*edge*edge-vec3(92.,790.,4050.)*p.y*p.y);
        float a=.145*drop+dot(shadow,vec3(.224,.278,.318));
        a*=1.-smoothstep(.74,1.,max(abs(coord.x-.5),abs(coord.y-.5))*2.);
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
