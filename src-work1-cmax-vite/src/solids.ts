import * as T from 'three'
import {surface} from './finish'

export type Point = [number, number]
type XYZ = [number, number, number]
type Finish = 'alloy' | 'polymer' | 'bright' | 'circuit'
const finish: Record<Finish, T.ShaderMaterial> = {
  alloy: surface(.67,.32), polymer: surface(.11,.56), bright: surface(.89,.19), circuit: surface(.26,.4),
}

// Profiles run counterclockwise. Offset the adjacent edge lines, so every
// chamfer has the same width even at the cropped perimeter of the honeycomb.
export function inset(p: Point[], amount: number): Point[] {
  const normals = p.map(([x,y],i) => {
    const [u,v] = p[(i+1)%p.length]
    const s = 1 / Math.hypot(u-x,v-y)
    return [(y-v)*s,(u-x)*s]
  })
  return p.map(([x,y],i) => {
    const [a,b] = normals[(i+p.length-1)%p.length], [c,d] = normals[i]
    const s = amount / (1+a*c+b*d)
    return [x+s*(a+c), y+s*(b+d)]
  })
}

export function rect(x:number, y:number, w:number, h:number, r=0): Point[] {
  const l=x-w/2, b=y-h/2, t=y+h/2, a=x+w/2
  if(!r) return [[l,b],[a,b],[a,t],[l,t]]
  return [[l+r,b],[a-r,b],[a,b+r],[a,t-r],[a-r,t],[l+r,t],[l,t-r],[l,b+r]]
}

export function clip(p:Point[], a:number,b:number,d:number) {
  const result: Point[] = []
  p.forEach(([x,y],i)=>{
    const [u,v]=p[(i+1)%p.length]
    const s=a*x+b*y-d, t=a*u+b*v-d
    if(s<=0) result.push([x,y])
    if(s*t<0) result.push([x+(u-x)*s/(s-t), y+(v-y)*s/(s-t)])
  })
  return result
}

class Faces {
  pos:number[]=[]
  normals:number[]=[]
  rgb:number[]=[]
  indices:number[]=[]
  face(points:XYZ[], color:T.Color, n?:XYZ) {
    const start=this.pos.length/3
    const [a,b,c]=points
    const normal=n || new T.Vector3(...b).sub(new T.Vector3(...a))
      .cross(new T.Vector3(...c).sub(new T.Vector3(...a))).normalize().toArray()
    for (const p of points) {
      this.pos.push(...p)
      this.normals.push(...normal)
      this.rgb.push(color.r,color.g,color.b)
    }
    for(let i=2;i<points.length;i++) this.indices.push(start,start+i-1,start+i)
  }
  mesh(material:T.Material) {
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.normals,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3))
    g.setIndex(this.indices)
    return new T.Mesh(g,material)
  }
}

// Bake static fasteners, fins and ICs by finish, without per-part draw calls.
export class Solids {
  private buckets = { alloy:new Faces(), polymer:new Faces(), bright:new Faces(), circuit:new Faces() }
  group(name:string) {
    const root=new T.Group()
    root.name=name
    for(const k of Object.keys(finish) as Finish[]) {
      if(this.buckets[k].indices.length) root.add(this.buckets[k].mesh(finish[k]))
    }
    return root
  }

  slab(profile:Point[], lo:number, hi:number, color:number, bevel=0, kind:Finish='alloy') {
    const f=this.buckets[kind], c=new T.Color(color)
    const wall=c.clone().multiplyScalar(kind==='alloy'?.123:.67)
    const rim = bevel ? inset(profile,bevel) : profile
    const level=(points:Point[],h:number):XYZ[]=>points.map(([x,y])=>[x,y,h])
    const bottom=level(profile,lo), side=level(profile,hi-bevel), top=level(rim,hi)
    f.face(top,c,[0,0,1])
    f.face([...bottom].reverse(),c,[0,0,-1])
    for(let i=0;i<profile.length;i++) {
      const j=(i+1)%profile.length
      f.face([bottom[i],bottom[j],side[j],side[i]],wall)
      if(bevel) f.face([side[i],side[j],top[j],top[i]],c)
    }
  }
  box(x:number,y:number,z:number,w:number,h:number,depth:number,color:number,b=0,kind:Finish='alloy') {
    this.slab(rect(x,y,w,h),z-depth/2,z+depth/2,color,b,kind)
  }
  beam(x:number,y:number,u:number,v:number,z:number,w:number,d:number,color:number,b=0,kind:Finish='alloy') {
    const k=.5*w/Math.hypot(u-x,v-y), a=(y-v)*k, t=(u-x)*k
    this.slab([[x-a,y-t],[u-a,v-t],[u+a,v+t],[x+a,y+t]],z-d/2,z+d/2,color,b,kind)
  }

  // Revolved profiles allow hollow recesses and lathed, stepped rims.
  lathe(x:number,y:number,profile:Point[],color:number,kind:Finish='bright',n=32) {
    const f=this.buckets[kind], c=new T.Color(color)
    const start=f.pos.length/3
    for(let i=0;i<profile.length-1;i++) {
      const [r,z]=profile[i], [q,t]=profile[i+1]
      const len=Math.hypot(r-q,t-z)
      for(let j=0;j<=n;j++) {
        const a=2*Math.PI*j/n, cos=Math.cos(a), sin=Math.sin(a)
        f.pos.push(x+r*cos,y+r*sin,z,x+q*cos,y+q*sin,t)
        const normal=[cos*(t-z)/len,sin*(t-z)/len,(r-q)/len]
        f.normals.push(...normal,...normal)
        f.rgb.push(c.r,c.g,c.b,c.r,c.g,c.b)
        if(j===n) continue
        const o=start+2*(i*(n+1)+j)
        f.indices.push(o,o+2,o+1,o+1,o+2,o+3)
      }
    }
  }
  disc(x:number,y:number,z:number,r:number,d:number,col:number,kind:Finish='bright',n=24) {
    this.lathe(x,y,[[0,z],[r,z],[r,z+d],[0,z+d]],col,kind,n)
  }
  screw(x:number,y:number,z:number,r=4.5) {
    this.lathe(x,y,[[r,z],[r*.8,z+.6],[r*.55,z+.6],[r*.44,z+.18]],0x9da4ac,'bright',20)
    this.disc(x,y,z-.1,r*.55,.27,0x0a1016,'polymer',6)
  }
}

export function canvas(w:number,h:number) {
  const surface=document.createElement('canvas')
  surface.width=w
  surface.height=h
  const ctx=surface.getContext('2d')
  if(!ctx) throw Error('Canvas 2D is required to generate display textures')
  return ctx
}

export function texture(ctx:CanvasRenderingContext2D) {
  const t=new T.CanvasTexture(ctx.canvas)
  t.colorSpace=T.SRGBColorSpace
  t.anisotropy=4
  return t
}
