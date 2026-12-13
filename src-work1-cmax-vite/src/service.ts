import * as T from 'three'
import { dark, graphite } from './casting'
import { canvas, rect, Solids, texture } from './solids'

const steel=0xa0a9b0, gold=0xf4bb55, green=0x116547, black=0x11151a

function connector(b:Solids,x:number,y:number,z:number) {
  b.slab(rect(x,y,78,25,3),z,z+1.2,0x234233,.4,'circuit')
  b.slab(rect(x,y,64,19,2),z+1,z+4,black,.7,'polymer')
  b.box(x,y,z+4,56,12,.2,0x2f302e,0,'polymer')
  for(let i=-8;i<=8;i++) for(const k of [-1,1])
    b.disc(x+i*3,y+k*3,z+4,1.03,4.4,gold,'bright',8)
  for(const k of [-1,1]) b.screw(x+35*k,y,z+1.25,3.25)
}

function electronics(b:Solids,z:number) {
  for(const k of [-1,1]) {
    b.box(k*98,0,z+1.1,23,23,2.2,black,.55,'polymer')
    for(let i=-5;i<=5;i++) for(const s of [-1,1]) {
      b.box(k*98+i*1.7,12.6*s,z+.28,.82,3,.56,steel,0,'bright')
      b.box(k*98+12.6*s,i*1.7,z+.28,3,.82,.56,steel,0,'bright')
    }
    b.disc(k*104,7,z+2.2,1,.05,0x9098a0)
    for(let i=0;i<5;i++) {
      const x=(i*15+13)*k
      b.box(x,22*k,z+.8,10,5,1.6,black,.22,'polymer')
      for(const s of [-1,1]) {
        b.box(x,22*k+s*3,z+.26,9.6,.95,.5,steel,0,'bright')
        b.box(x,-22*k,z+.6,4,2.6,1.2,0xd8a869,.15,'circuit')
        b.box(x+2*s,-22*k,z+.62,.8,2.6,1.25,steel,0,'bright')
      }
    }
  }
  connector(b,0,0,z)
}

function printLayout() {
  const c=canvas(1280,640)
  c.scale(4,4)
  c.fillStyle='#07533f'
  c.fillRect(0,0,320,160)
  for(let i=0;i<16;i++) {
    for(let j=0;j<4;j++) {
      const x=i*20,y=j*40
      c.fillStyle='#06392d'
      c.fillRect(x+1,y+2,18,36)
      c.strokeStyle='#26916b'
      c.lineWidth=.28
      for(let k=0;k<8;k++) {
        c.beginPath()
        c.moveTo(x+1+k,y+2)
        c.lineTo(x+1+k,y+12-k*.55)
        c.lineTo(x+10+k,y+21-k*.55)
        c.lineTo(x+10+k,y+36)
        c.stroke()
        c.fillStyle='#e4c37a'
        c.fillRect(x+2*k+3,y+12.7,.95,1.9)
        c.fillRect(x+2*k+3,y+25.7,.95,1.9)
      }
      c.fillStyle='#c5d5be'
      c.font='2.5px monospace'
      c.fillText('U'+(i+j*16+1),x+3,y+6.5)
      c.fillRect(x+2,y+31,3,1.45)
      c.fillRect(x+6,y+31,3,1.45)
      c.fillRect(x+2,y+34,3,1.45)
    }
  }
  c.fillStyle='#e4f3db'
  c.font='bold 5px sans-serif'
  c.fillText('CHIPSHOW    C-MAX-A    /    COB',117,159)
  return new T.MeshStandardMaterial({map:texture(c),roughness:.39,metalness:.26})
}

export const layerNames=['COB resin','RGB substrate','Driver PCB','Heat spreader','Magnesium chassis'] as const
export function moduleLayers() {
  const pcb = new Solids(), plate = new Solids(), tray = new Solids(), rgb = new Solids()
  // Z increases towards the viewer. The mating spring pins stop at the cold plate.
  tray.slab(rect(0,0,314,155,4),-14.5,-11.5,0x343b42,1.15)
  for(const s of [-1,1]) {
    tray.box(154*s,0,-1,6,155,26,0x606972,.65)
    tray.box(0,76*s,-1,307,5,26,0x606972,.65)
    tray.box(0,62*s,-3,300,3.2,20,0x747f85,.62)
    tray.box(118*s,0,-4,5,114,19,0x555f66,.65)
    for(const t of [-1,1]) {
      tray.beam(150*s,72*t,108*s,27*t,-2.5,4.4,20,0x6a7379,.72)
      tray.beam(76*s,72*t,47*s,29*t,-2.5,3.8,20,0x69747c,.6)
      tray.beam(9*s,72*t,42*s,28*t,-2.5,4.1,20,0x68727a,.6)
      tray.screw(148*s,43*t,-10,4.5)
    }
    for(const x of [-132,0,132]) {
      const y=s*58
      tray.disc(x,y,-11.6,17,2,0x171d23,'polymer')
      tray.disc(x,y,-11,14,21,0x474f55,'alloy')
      tray.lathe(x,y,[[14,9],[14,12.5],[13,13.3],[11,13.3],[11,11.9]],0x717a80,'alloy')
      tray.disc(x,y,11,10.8,3,0xc2c8d2)
      tray.lathe(x,y,[[9,14],[8.3,14.08],[8.1,14]],0x969ea5)
      plate.disc(x,y,14,11.3,1.68,steel)
      plate.lathe(x,y,[[0,13.96],[6.1,13.96],[7.6,14]],0x5e656b)
    }
    for(const x of [-95,95]) {
      tray.disc(x,s*63,6,6.5,6.4,graphite)
      tray.disc(x,s*63,11,3,4.5,steel)
    }
  }
  tray.slab(rect(0,0,247,75,6),-11.6,-10.8,0x161d23,.32)
  tray.slab(rect(0,0,237,66,5),-11,2.3,0x152320,.3)
  tray.slab(rect(0,0,232,63,3),2.3,4.1,green,.35,'circuit')
  for(let i=0;i<18;i++) {
    const x=(i-8.5)*8
    tray.beam(x*1.1,30,x,15,4.15,.45,.09,0x37ac81,0,'circuit')
    tray.beam(x*1.1,-30,x,-15,4.15,.45,.09,0x37ac81,0,'circuit')
  }
  electronics(tray,4.15)
  for(const k of [-1,1]) {
    for(let j=0;j<8;j++) {
      const x=k*(44+j*3.6)
      tray.beam(x,7*k,x+6*k,13*k,4.16,.35,.11,0x309e71,0,'circuit')
      tray.beam(x+6*k,13*k,x+6*k,20*k,4.16,.35,.11,0x309e71,0,'circuit')
      tray.disc(x,7*k,4.24,.48,.12,gold,'bright',8)
    }
    for(let j=0;j<3;j++) {
      const x=k*(108+j*3)
      tray.box(x,-17,4.7,1.5,4,.95,0xc4bab0,.12,'circuit')
    }
  }
  for(const x of [-110,110]) for(const y of [-25,25]) tray.screw(x,y,4.2,3)
  plate.slab(rect(0,0,318.4,158.6,3),15.6,19.6,0xb0bac4,.54)
  for(let i=-8;i<=8;i++) {
    const y=i*8.35
    for(const k of [-1,1]) plate.box(88*k,y,20.05,114,1.25,1.1,0x99a4ae,.26)
  }
  for(const k of [-1,1]) for(const t of [-1,1]) {
    plate.screw(k*150,t*70,19.6,3.8)
    plate.screw(k*22,t*70,19.6,3.8)
  }
  plate.box(0,0,15.25,64,19,1,graphite,.25)
  plate.box(0,0,14.62,57,13,.5,dark)
  for(let i=-8;i<=8;i++) for(const k of [-1,1]) plate.disc(i*3,k*3,14.09,1.12,.34,gold,'bright',8)
  pcb.slab(rect(0,0,318.6,158.6,1),20.7,22.7,green,.25,'circuit')
  for(let i=0;i<16;i++) for(let j=0;j<4;j++) {
    const x=i*20-150,y=j*40-20*3
    pcb.box(x,y,23.65,13.6,10,1.76,black,.43,'polymer')
    pcb.box(x-3.8,y+2,24.54,1.2,1.2,.1,0x727b7a)
  }
  connector(pcb,0,0,22.87)
  rgb.slab(rect(0,0,319.9,159.9,.65),31.4,33.95,0x1b2026,.32,'polymer')
  const board=pcb.group('Driver array')
  const print=new T.Mesh(new T.PlaneGeometry(318,158),printLayout())
  print.position.z=22.81
  board.add(print)
  for(const s of [-1,1]) {
    rgb.box(158.5*s,0,26,2.5,159.6,16.4,0x20242b,.25,'polymer')
    rgb.box(0,78.6*s,26,317,2.4,16.4,0x20242b,.25,'polymer')
    rgb.box(159.35*s,0,23.4,1.15,159.4,2.4,0x4b5259,.22)
    rgb.box(0,79.4*s,23.4,318,1.1,2.4,0x4b5259,.22)
  }
  const optics=new T.Group()
  optics.name=layerNames[0]
  const glass=new T.Mesh(new T.BoxGeometry(319.91,159.91,1),new T.MeshStandardMaterial({
    color:0x95cdda,roughness:.26,metalness:.18,transparent:true,opacity:.29,depthWrite:false
  }))
  glass.position.z=34.5
  optics.add(glass)
  return {tray:tray.group('Magnetic seat'),layers:[optics,rgb.group('LED substrate'),board,plate.group('Aluminium heat spreader')]}
}

export function puller() {
  const cups=new Solids(), handle=new Solids(), rubber=new Solids(), orange=0xff6716
  for(const k of [-1,1]) {
    const x=87*k
    cups.lathe(x,0,[[0,0],[54,0],[55,1],[55,3],[53,4],[48,4],[46,7],[38,10],[0,10]],black,'polymer',72)
    cups.lathe(x,0,[[47,7],[46,10],[39,16],[34,19],[31,20],[0,20]],0x333941,'polymer',72)
    cups.lathe(x,0,[[45,11],[44,13],[40,16],[39,16]],orange,'alloy',72)
    cups.lathe(x,0,[[29,20],[28,22],[25,23],[22,23],[22,20]],steel)
    cups.disc(x,0,19,19,9,graphite,'polymer')
    cups.slab(rect(x,0,40,32,6),24,39,orange,2.5)
    for(const t of [-1,1]) {
      cups.screw(x+6*k,t*10,39,3)
      cups.slab(rect(x,t*29,12,23,3),16,23,black,1,'polymer')
    }
    handle.beam(x,31,66*k,68,0,20,23,orange,2.4)
    handle.beam(x,33,67*k,68,0,6,24,0xbb3904,.7)
    handle.screw(x,34,12.3,5)
    cups.slab(rect(121*k,0,36,18,4),25,32,orange,1.4)
    for(let i=0;i<4;i++) cups.box((126+i*3)*k,0,32.3,1,13,.9,0xb5400b,.27)
  }
  handle.slab(rect(0,67,148,21,6),-9,9,orange,2.6)
  rubber.lathe(0,0,[[0,-58],[12,-58],[15,-55],[15,55],[12,58],[0,58]],0x202329,'polymer')
  for(let i=-8;i<=8;i++) {
    const z=i*5.8
    rubber.lathe(0,0,[[15,z-1.85],[15.7,z-1],[15.7,z+1],[15,z+1.85]],0x383d44,'polymer')
  }
  for(const k of [-1,1]) {
    const z=53*k
    rubber.lathe(0,0,[[15,z-1.35],[16.5,z-.35],[16.5,z+.35],[15,z+1.35]],steel)
    cups.disc(108*k,0,32,6.4,1,black)
    cups.screw(108*k,0,33,5.5)
  }
  const root=cups.group('Dual vacuum lifter'), grip=handle.group('Grip')
  grip.rotation.x=Math.PI/2
  const sleeve=rubber.group('Elastomer sleeve')
  sleeve.rotation.y=Math.PI/2
  sleeve.position.z=67
  root.add(grip,sleeve)
  return root
}
