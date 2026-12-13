import * as T from 'three'
import {clip, inset, Point, rect, Solids} from './solids'

export const graphite=0x222831, dark=0x0a0e14
const magnesium=0x7d8389, flank=0x515863

function grille(b:Solids, cell:Point[],x:number,y:number) {
  b.slab(cell,25,28.2,0x303640,.7)
  b.slab(inset(cell,3),28,28.55,0x080b10,.2,'polymer')
  const angle=x===0||y===0 ? 0 : -Math.sign(x*y)*Math.PI/3
  const a=-Math.sin(angle), h=Math.cos(angle), origin=a*x+h*y
  const field=inset(cell,4)
  if(x===0) {
    const flip=Math.sign(y)
    const p:Point[]=[[-48,-52],[48,-52],[23,-13],[23,46],[-23,46],[-23,-13]]
    for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]])
      b.beam(p[i][0],y+flip*p[i][1],p[j][0],y+flip*p[j][1],29.6,2.6,2.5,flank,.35)
    b.box(0,y+flip*21,29.1,46,66,1,flank)
    b.slab([[-46,-48],[46,-48],[23,-10],[-23,-10]].map(([u,v])=>[u*flip,y+flip*v]),28.3,29.7,flank)
  }
  for(let i=-10;i<=10;i++) {
    const d=origin+i*4.98
    const strip=clip(clip(field,a,h,d+1.17),-a,-h,-d+1.17)
    b.slab(strip,x===0?29.8:28.3,34.8,0x85898b,.29)
  }
  const p=inset(cell,1.4)
  for(let i=0;i<cell.length;i++) {
    b.beam(...p[i],...p[(i+1)%cell.length],31.25,2.8,7.4,magnesium,.5)
  }
}

function handhold(b:Solids) {
  b.slab([[-34,181.6],[34,181.6],[66,237.8],[-66,237.8]],24.8,29,magnesium,.9)
  b.slab([[-34,182],[34,182],[41,195],[-41,195]],28.7,34.9,magnesium,.8)
  b.slab([[-41,195],[41,195],[37,201],[-37,201]],29,32,flank,.7)
  b.slab([[-38,200],[38,200],[56,232],[-56,232]],28.9,30.1,dark,.2,'polymer')
  b.slab([[-55,228],[55,228],[63,237.7],[-63,237.7]],29,35,magnesium,1.35)
  for(const s of [-1,1]) {
    b.beam(36*s,189,60*s,231,31.8,6.4,6,magnesium,.9)
    b.beam(39*s,199,55*s,228,30.1,4.4,2.9,graphite,.7)
  }
}

function rearCasting() {
  const b=new Solids()
  b.slab(rect(0,0,633,476,9),16,25.3,0x14171b,1)
  // Across flats 120 mm. Alternating columns are offset by half a cell.
  const r=120/Math.sqrt(3)
  for(let col=-2;col<=2;col++) {
    for(let row=-2;row<=2;row++) {
      const x=col*1.5*r, y=(row+(Math.abs(col)%2)*.5)*120
      if(y>240 || (x===0 && y===240)) continue
      const hex:Point[]=Array.from({length:6},(_,i)=>[
        x+r*Math.cos(i*Math.PI/3), y+r*Math.sin(i*Math.PI/3)])
      const cell=inset(clip(clip(hex,0,1,239),0,-1,239),1.55)
      const vent=col===0? Math.abs(y)===120 : Math.abs(col)===1 ? Math.abs(y)===60 : y===0
      if(vent) grille(b,cell,x,y)
      else b.slab(cell,25.1,35,magnesium,.82)
    }
  }
  handhold(b)
  for(const s of [-1,1]) {
    // The cast border follows the zigzag of the last column.
    for(const y of [-120,0,120]) {
      const p:Point[]=[[s*245,y-59],[s*315,y-59],[s*315,y+59],[s*245,y+59]]
      if(s<0) p.reverse()
      p.unshift([s*279,y])
      b.slab(p,25,31.9,magnesium,.9)
    }
    for(const t of [-1,1]) {
      const p:Point[]=[[245,181],[314,181],[314,226],[304,237.8],[278,237.8]]
      if(t*s<0) p.reverse()
      b.slab(p.map(([x,y])=>[x*s,y*t]),24.9,34.1,magnesium,1)
      const u=s*289,v=t*211
      b.lathe(u,v,[[9.7,34.1],[9.1,34.88],[7.7,34.88],[6.2,34.24]],0x9ea2a7,'alloy')
      b.disc(u,v,34.14,7.25,.11,0x12161b,'polymer')
      b.lathe(u,v,[[5.5,34.25],[4.6,34.58],[3.3,34.58],[2.4,34.25]],0x787f86)
      b.disc(u,v,34.22,2.75,.15,0x070b10,'polymer',6)
      b.slab(rect(301*s,153*t,29,30,7),32,34.3,0x484e57,1)
      b.screw(305*s,153*t,34.3,4.7)
      b.slab(rect(298*s,102*t,32,132,4),31.4,34,0x666d72,.8)
    }
    b.slab(rect(298*s,0,31,68,5),30,32.4,0x171d21,.84)
    b.slab(rect(298*s,0,22,60,4),32.35,32.5,0x040607,0,'polymer')
    for(const u of [-1,1]) b.box(298*s+13.3*u,0,33,5,74,3,flank,.64)
  }
  const rear=b.group('Honeycomb · three fin directions')
  rear.rotation.y=Math.PI
  return rear
}

function rail(length:number, long:boolean) {
  const b=new Solids(), a=length/2
  b.slab(rect(1,0,48,length,4),-10,-4,0x252930,1)
  b.slab(rect(-10,0,25,length,3),-5,-1.3,flank,.9)
  b.box(-21,0,-.9,3.5,length-8,1.8,0x2c3038,.36)
  b.box(23,0,-2.6,5,length-4,4.1,flank,.62)
  for(const s of [-1,1]) {
    const h=a-40
    b.slab(rect(10,s*(h/2+39),30,h,3),-5,-.4,0x5d646c,.98)
    b.slab(rect(5,s*33,36,7,2),-5,-.4,0x5d646c,.75)
    b.slab(rect(2,s*(a-17),45,33,4),-3,0,0x747a7f,.85)
    b.disc(3,s*(a-17),-.05,7,.15,dark,'polymer')
    b.screw(3,s*(a-17),.1,5.6)
    const y=s*(a-78)
    b.slab(rect(7,y,24,39,4),-.5,-.1,graphite,.25)
    b.slab(rect(7,y,20,35,4),-.2,.08,dark,0,'polymer')
    b.slab(rect(8,y,11,21,3),0,.65,0x90979a,.55,'bright')
    b.screw(8,y,.65,3.9)
    for(const i of [-1,1]) b.screw(-12,s*(a-74)+i*28,-1,3.6)
    if(long) {
      b.disc(5,160*s,-.4,10,.5,graphite,'polymer')
      b.disc(5,160*s,.1,7,1.1,0x93999d)
      b.screw(5,160*s,1.2)
    }
  }
  b.slab(rect(9,0,23,59,4),-5,-3.8,dark,0,'polymer')
  for(let i=0;i<4;i++) b.disc(7,-12+i*8,-3.9,1.55,.85,0xe1b477)
  return b.group('Interlock and alignment rail')
}

export function cabinet() {
  const casting=new T.Group()
  casting.name='Magnesium chassis · 640 × 480 × 70 mm'
  const frame=new Solids()
  frame.slab(rect(0,0,623,463,9),-23,-14.2,0x252d34,1)
  for(const k of [-1,1]) {
    frame.box(309*k,0,-1,15,470,39,graphite,.9)
    frame.box(0,k*230,-1,618,12,39,graphite,.9)
    const side=rail(476,false)
    side.rotation.y=k*Math.PI/2
    side.position.set(318.5*k,0,-6)
    if(k===-1) side.rotateZ(Math.PI)
    const end=rail(636,true)
    end.rotation.set(-k*Math.PI/2,0,Math.PI/2)
    end.position.set(0,238.1*k,-6)
    if(k===-1) end.rotateZ(Math.PI)
    casting.add(side,end)
  }
  casting.add(frame.group('Inner perimeter'),rearCasting())
  return casting
}
