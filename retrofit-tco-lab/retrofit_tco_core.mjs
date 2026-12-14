// Linear inputs in mm, mass in kg, power in W. A blank optional measurement is null.
const known = value => ({status:'known',value})
const required = (...fields) => ({status:'required',fields})
const mm = n => Math.round(n*1000)
const rounded = n => Number(n.toFixed(9))

export function defaults(preset,tariff) {
  return {
    opening:{...preset.opening}, legacy:{...preset.legacy}, product:preset.variant_id,
    installation:{left:0,right:0,top:0,bottom:0,gx:0,gy:0,supportKg:null,bracket:30,
      cable:15,recess:0,mountHeight:null,path:'unknown',substrate:'unknown'},
    tariff, operation:{days:365,hours:16,conditioned:1,rate:tariff.rate,cop:tariff.cop,
      oldCapital:null,newCapital:null,oldMaintenance:null,newMaintenance:null},
    electrical:{voltage:tariff.voltage,breaker:tariff.breaker,pf:0.95,background:0,noncontinuous:0},
    optics:{focal:50,sensor:5.94,distance:6,shutter:60,lux:500,black:0.1}
  }
}

function axis(opening,unit,start,end,joint) {
  const [span,size,a,b,gap]=[opening,unit,start,end,joint].map(mm)
  const available=span-a-b
  const count=Math.floor((available+gap)/(size+gap))
  if(count<1) return {count,short:(size-available)/1000}
  const active=count*size+(count-1)*gap
  const first=a+(available-active)/2
  const short=count<Math.floor(span/size) ? (active+size+gap-available)/1000 : 0
  return {count,active:active/1000,first:first/1000,last:(span-active-first)/1000,short}
}

function energy(watts,hours,fraction,cop,rate) {
  const display=watts*hours/1000
  const cooling=fraction===0 ? 0 : display*fraction/cop
  return {watts,display,cooling,heat:watts*fraction*3.412141633,annual:(display+cooling)*rate}
}

function cost(legacyW,watts,indoor,op) {
  const fraction=indoor ? op.conditioned : 0
  if(fraction>0 && !(op.cop>0)) return required('cop')
  if(op.rate===null) return required('rate')
  const hours=op.days*op.hours
  const old=energy(legacyW,hours,fraction,op.cop,op.rate)
  const led=energy(watts,hours,fraction,op.cop,op.rate)
  const totals=[op.oldCapital,op.newCapital,op.oldMaintenance,op.newMaintenance].every(v=>v!==null)
  const years=Array.from({length:6},(_,year)=>{
    const legacy=year*old.annual+(totals ? op.oldCapital+year*op.oldMaintenance : 0)
    const proposed=year*led.annual+(totals ? op.newCapital+year*op.newMaintenance : 0)
    return {year,legacy,proposed,savings:legacy-proposed}
  })
  return known({mode:totals?'tco':'energy',hours,old,led,years,displayDelta:rounded((led.display-old.display)*5)})
}

export function branches(count,p,tariff,e) {
  const {voltage,pf,breaker,background,noncontinuous}=e
  const maxW=count*p.max_w
  const amps=maxW/(voltage*pf)
  const factor=tariff.region_id==='US_NEC'?1.25:1
  const sizing=amps*factor+noncontinuous
  const psus=count*p.psus_per_cabinet
  const leakageUa=psus*p.psu_leakage_ua+background
  const limit=Math.ceil((9000-background)/p.psu_leakage_ua)-1
  const byPower=Math.floor((breaker-noncontinuous)*voltage*pf/(p.max_w*factor))
  const byLeak=Math.floor(limit/p.psus_per_cabinet)
  if(byLeak<1) return required('background')
  if(byPower<1) return required('breaker')
  const capacity=Math.min(byPower,byLeak)
  const circuits=Math.ceil(count/capacity)
  const largest=Math.ceil(count/circuits)
  return known({psus,limit,leakageUa,rcdBranches:Math.ceil(count/byLeak),maxW,amps,sizing,
    check277:voltage>240,capacity,circuits,largest,
    branchUa:largest*p.psus_per_cabinet*p.psu_leakage_ua+background,
    branchA:largest*p.max_w/(voltage*pf)*factor+noncontinuous})
}

function optics(p,hot,o) {
  const {focal,sensor,distance,lux,black,shutter}=o
  if(distance*1000<=focal) return required('distance')
  if(sensor<=0) return required('sensor')
  const axes=[p.pitch_x_mm,p.pitch_y_mm].map(pitch=>({
    pitch, acuity:pitch/Math.tan(Math.PI/10800)/1000,
    samples:focal*pitch/(sensor/1000*(distance*1000-focal)),
    nyquist:focal*(1+pitch/(2*sensor/1000))/1000
  }))
  const white=hot && p.nits_55c!==null ? p.nits_55c : p.nits
  const reflected=p.opaque ? lux*p.reflectance/Math.PI : null
  if(p.opaque && black+reflected<=0) return required('black','lux')
  const contrast=p.opaque ? (white+reflected)/(black+reflected) : null
  return known({axes,white,contrast,reflected,periods:p.refresh_hz===null?null:p.refresh_hz/shutter})
}

export function plan(input,p) {
  const {opening,legacy,installation:i,tariff,operation,electrical:e}=input
  const x=axis(opening.width,p.width_mm,i.left,i.right,i.gx)
  const y=axis(opening.height,p.height_mm,i.top,i.bottom,i.gy)
  const shortfall={width:x.short,height:y.short}
  if(x.count<1 || y.count<1) return {status:'no-fit',shortfall:{
    width:x.count<1?x.short:0,height:y.count<1?y.short:0}}
  const count=x.count*y.count
  const kg=rounded(count*p.kg)
  const legacyKg=rounded(legacy.panelCount*legacy.panelKg+legacy.removedMountKg)
  const projection=rounded(Math.max(0,p.depth_mm+i.bracket+i.cable-i.recess))
  const geometry={cols:x.count,rows:y.count,count,width:x.active,height:y.active,
    left:x.first,right:x.last,top:y.first,bottom:y.last,shortfall,kg,legacyKg,projection}
  let load=required('supportKg')
  if(i.supportKg!==null){
    const newKg=rounded(kg+i.supportKg)
    const deltaKg=rounded(legacyKg-newKg)
    load=known({newKg,deltaKg,deltaPsf:deltaKg*.204816/(opening.width*opening.height/1e6)})
  }
  const width=x.count*p.pixels_x, height=y.count*p.pixels_y
  const loss=width<legacy.px || height<legacy.py
  const requiredPitch=loss?Math.min(x.count*p.width_mm/legacy.px,y.count*p.height_mm/legacy.py):null
  const canvas=known({width,height,loss,requiredPitch})
  const electrical=branches(count,p,tariff,e)
  const flags=['din',i.substrate]
  if(i.path==='yes' && i.mountHeight>685.8 && i.mountHeight<=2032 && projection>101.6) flags.push('over4in')
  if(loss) flags.push('loss')
  if(x.short || y.short) flags.push('short')
  if(i.path==='unknown' || (i.path==='yes' && i.mountHeight===null)) flags.push('context')
  else if(i.path==='yes' && i.mountHeight>685.8 && i.mountHeight<=2032)
    flags.push(projection>100?'review':'screen')
  if(e.voltage>240) flags.push('check277')
  if(tariff.region_id==='GCC_55C' && p.nits_55c!==null) flags.push('hot')
  return {status:'fit',input:structuredClone(input),product:p,geometry,load,canvas,electrical,flags,
    cost:cost(legacy.watts,count*p.typ_w,p.indoor,operation),
    optics:optics(p,tariff.region_id==='GCC_55C',input.optics)}
}