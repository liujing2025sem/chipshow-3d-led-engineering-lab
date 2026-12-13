export const catalog = {
  cob: {name:'C-MAX-A COB', size:[640,480,70], kg:7.5, psu:1, peak:190, avg:65, pack:[2.7,1.28],
    service:'Dual-cup vacuum-suction front service for modules, PSUs and receiving cards. Include 3–5% same-lot spare modules.',
    pixels:{'1.25':[512,384],'1.53':[416,312],'1.86':[344,258]}},
  stage: {name:'C-Shine-Plus', size:[500,500,81], kg:7.5, psu:1, peak:180, avg:62, pack:[3.4,1.45],
    service:'Magnetic front modules and −10° to +10° arc-lock.',
    pixels:{'1.9':[256,256],'2.6':[192,192],'2.97':[168,168],'3.91':[128,128]}},
  slim: {name:'C-Slim', size:[960,960,95], kg:29, psu:2, peak:580, avg:195, pack:[2.8,1.28],
    service:'IP66. Front and rear access. 6,500 nits design basis.',
    pixels:{4:[240,240],5:[192,192],'6.67':[144,144],8:[120,120],10:[96,96]}},
  fit: {name:'C-Fit-Easy', size:[960,960,130], kg:34, psu:2, peak:620, avg:210, pack:[2.8,1.28],
    service:'IP65. Front and rear slide-out service.',
    pixels:{4:[240,240],5:[192,192],'6.67':[144,144],8:[120,120],10:[96,96],16:[60,60]}},
  smart: {name:'C-Smart IP67', size:[640,320,65], kg:5.24, psu:1, peak:135, avg:46, pack:[2.6,1.25],
    service:'Sealed monoblock. Confirm bracket and cable clearance.',
    pixels:{'2.96':[216,108],'3.91':[164,82],'5.95':[108,54]}},
  trans: {name:'C-Trans', size:[1000,500,75], kg:12, psu:1, peak:280, avg:95, pack:[2.75,1.28],
    service:'11 × 20 × 940 mm = 206,800 mm² / 500,000 mm². 41.36% whole-panel physical openness vs 50% nominal blade repeat (20/40 mm).',
    pixels:{'10.41':[96,48]}},
  vms: {name:'C-TRA-VMS', size:[960,960,140], kg:36, psu:2, peak:480, avg:155, pack:[2.9,1.32],
    service:'Road-traffic VMS only. Obtain EN 12966 class evidence, DoP and project enclosure drawing.',
    pixels:{10:[96,96],16:[60,60],20:[48,48]}}
}
export const controllers = {
  mx:{name:'MX40 Pro · 8-bit',port:659722,cap:9000000,outputs:20},
  hdr:{name:'MX40 Pro · 10-bit A10s Pro',port:494791,cap:9000000,outputs:20},
  vx:{name:'VX1000 · 8-bit',port:650000,cap:6500000,outputs:10}
}
export const rates = {USD:0.1427,EUR:0.18}
export const presets = {
  'boardroom-4k-cob':'Boardroom 4K COB, C-MAX-A P1.25, 5120 × 2880 mm, 0 mm rear clearance, 95 mm pocket, 208V.',
  'us-14x48-bulletin':'SAM.gov US 14 × 48 ft DOOH billboard, C-Slim P6.67, 480Y/277V, PSU UL 62368-1 UR only.',
  'eu-atrium-louver':'EU TED atrium louver facade 10000 × 6000 mm, C-Trans P10.41, 50% openness, 230V.',
  'eu-30ma-auditorium':'BOAMP EU auditorium C-MAX-A P1.53, 3200 × 1440 mm, 15 PSUs on one 30 mA RCD, 230V.',
  'gcc-55c-desert-plaza':'Etimad KSA outdoor C-Slim P5, 9600 × 4800 mm, 55°C, 6,500 nits, 400/230V 60Hz.',
  'touring-xr-stage':'EU touring curved xR stage C-Shine-Plus P2.6 8000 × 4500 mm, 10-bit low latency, 230V.'
}
export const alerts = {
  UL:'Require whole-sign UL 48 or AHJ-approved evaluation. UL 62368-1 PSU recognition (UR) alone is insufficient.',
  NEC:'NEC 600.6 · Specify a within-sight lockable disconnect. Confirm the local edition.',
  STEP:'277V / 480V exceeds the 240V PSU ceiling. Block direct connection. Require a dry-type step-down transformer to 208Y/120V.',
  RCD:'IEC 60364-5-53 · 30 mA RCD. Keep steady leakage < 9 mA. At 0.60 mA each, use ≤ 14 PSUs per branch.',
  EN:'RFI · Remove EN 12966 from commercial DOOH. Road-traffic VMS only (C-TRA-VMS). Confirm the applicable CPR transition with the authority. Review EN IEC 62368-1 and EN 55032 / EN 55035.',
  ROAD:catalog.vms.service, OPEN:catalog.trans.service, FRONT:catalog.cob.service,
  SPARE:'Specify 3–5% same-lot COB spares. Replace complete modules on site.',
  DEPTH:'Pocket below 95 mm. Check 70 mm cabinet plus 20–25 mm mounting frame before approval.',
  INTERNAL:'Above 65°C internal, require 50% emergency mode (3,250 nits) and SNMP alarm. Verify protection settings with factory.',
  HEAT:'C-Slim · At 55°C specify 80% command, 5,200 nits sustained target from 6,500 nits and verify 70% PSU envelope. Require thermal test evidence.',
  HOT:'Obtain a site-specific thermal curve before specifying sustained brightness.',
  PORT:'Use whole cabinets per 1G port. Check rectangular row ceilings and the native canvas.',
  CAP:'Single chassis exceeded. Split the native canvas across synchronized processors.',
  PITCH:'Requested pitch unavailable for this series. Confirm the proposed alternative.',
  VOLT:'Confirm the regional supply and branch voltage with the electrical designer.',
  SIGNAL:'Confirm receiver, bit depth and refresh rate. This schedule models 60 Hz only.',
  INVALID_HASH_PARAM_SANITIZED:'Invalid link parameters removed. Review dimensions and series.'
}
export const redFlags = ['INTERNAL','UL','STEP','EN','SPARE','DEPTH','HEAT','HOT','CAP','PITCH','VOLT','SIGNAL','INVALID_HASH_PARAM_SANITIZED']
const number = s => Number(s.replaceAll(',',''))
const round = n => Math.round(n*1000)/1000
const defaults = {cob:'1.25',slim:'6.67',trans:'10.41',fit:'8',stage:'2.6',smart:'3.91',vms:'16'}
export function parseRfpText(raw, lot) {
  const text = raw.normalize('NFKC').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/ملم/g,'mm').replace(/(\d)\s*متر/g,'$1m').replace(/(\d)\s*قدم/g,'$1ft').replace(/(\d)\s*فولت/g,'$1V').replace(/°\s*م/g,'°C')
  const parts = text.split(/\bLot\s+(\d+)\s*[:.-]/i)
  const lots = parts.filter((_,i)=>i%2)
  if (lots.length>1 && !lots.includes(lot)) return {error:'LOT_SELECTION_REQUIRED',lots}
  const t = lots.length>1 ? parts[lots.indexOf(lot)*2+2] : text
  const due = [...text.matchAll(/(?:Bids Due Date|Closing date(?: and time)?|Deadline)\s*:?\s*(\d{4}-\d\d-\d\d \d\d:\d\d)\s*\(?([A-Z]{2,5}\b|[A-Za-z ]+ Time)/g)].at(-1)
  const issued = [...text.matchAll(/Addendum\s+\d+\s*\(Issued\s+([\d-]+)/gi)].at(-1)
  const portal = /sam\.gov|NoticeId/i.test(text)?'SAM.gov':/BOAMP/i.test(text)?'BOAMP':/Etimad|اعتماد/i.test(text)?'Etimad':/\bTED\b|CPV/i.test(text)?'TED':'RFP'
  const ad = /advertising|billboard|dooh|bulletin|publicitaire|إعلان/i.test(t)
  const road = /traffic[- ]?VMS|variable message|road[- ]traffic|\bVMS\b|إشارات المرور/i.test(t) && !ad
  const en = t.match(/EN\s*12966(?::2014\+A1:2018)?/i)
  const region = /KSA|Riyadh|السعودية/i.test(t)||portal==='Etimad'?'KSA':/UAE|Dubai|GCC/i.test(t)?'UAE':
    /EU\b|UK\b|230\s*V|\bCE\b|IEC\s*60364/i.test(t)||['TED','BOAMP'].includes(portal)?'EU':'US'
  const series = road?'vms':/louver|fa[çc]ade|curtain.wall|C-Trans|transparent|واجهة/i.test(t)?'trans':
    /stage|touring|rental|C-Shine|location scénique|مسرح/i.test(t)?'stage':/C-Fit/i.test(t)?'fit':
    /IP67|C-Smart/i.test(t)?'smart':ad||/outdoor|exterior|extérieur|C-Slim|خارجية|desert/i.test(t)?'slim':'cob'
  const hw = catalog[series]
  const dim = /(\d[\d,]*(?:\.\d+)?)\s*(mm|m|feet|ft|['′])?(?:-?([\d.]+)["″])?\s*\(?(high|wide|height|width|H|W)?\)?\s*(?:[×x*]|by)\s*(\d[\d,]*(?:\.\d+)?)\s*(mm|m|feet|ft|['′])(?:-?([\d.]+)["″])?\s*\(?(W|H)?/i.exec(t.replace(/\d+\s*x\s*\d+\s*x\s*\d+\s*mm/gi,''))
  const grid = /(\d{1,2})\s*[×x]\s*(\d{1,2})\s*(?:C-|cabinets|array)/i.exec(t)
  let w = hw.size[0]*(grid?+grid[1]:8), h = hw.size[1]*(grid?+grid[2]:6)
  if (dim) {
    const mm = (v,u,i) => round(number(v)*(/^mm$/i.test(u)?1:/^m$/i.test(u)?1000:304.8)+Number(i||0)*25.4)
    w=mm(dim[1],dim[2]||dim[6],dim[3])
    h=mm(dim[5],dim[6],dim[7])
    if (/^h/i.test(dim[4]) || dim[8]==='W' || (!dim[4] && ad && w<h && /ft|feet|['′]/i.test(dim[6]))) [w,h]=[h,w]
  }
  const pitchMatch = /(?:\bP|pitch\s*[:≤=<>]*\s*P?)(\d+(?:[.,]\d+)?)\b/i.exec(t) || /(\d+(?:[.,]\d+)?)\s*mm\s+(?:pixel\s+)?pitch/i.exec(t)
  const requested = pitchMatch?String(Number(pitchMatch[1].replace(',','.'))):defaults[series]
  const pitch = Object.hasOwn(hw.pixels,requested)?requested:defaults[series]
  if (!dim && !grid && /\b(?:4K|UHD)\b/i.test(t)) {
    const [px,py]=hw.pixels[pitch]
    w=Math.ceil(3840/px)*hw.size[0]
    h=Math.ceil(2160/py)*hw.size[1]
  }
  const v = /(?:277|480)\s*V|480Y\/277/i.test(t)?(/277/.test(t)?277:480):Number(t.match(/\b(120|208|230|240|400)\s*V/i)?.[1] || (region==='US'?208:230))
  const amb = Number(t.match(/(-?\d{1,2})\s*°?\s*C\b(?!\s*internal)/i)?.[1] || 25)
  const rear = /(\d+)\s*mm\s*(?:rear|back|recess)/i.exec(t)||/(?:rear clearance|recess)\s*[:=]?\s*(\d+)\s*mm/i.exec(t)
  const recess = Number(rear?.[1] || 100)
  const depth = /(\d+)\s*mm\s*(?:total\s*)?pocket/i.exec(t)
  const psus = Number(t.match(/(\d+)\s*(?:switching\s*)?PSUs?\b/i)?.[1] || 0)
  const currency = region==='EU'?'EUR':'USD'
  const ctrl = /VX1000/i.test(t)?'vx':/10[- ]?bit|HDR/i.test(t)?'hdr':'mx'
  const config = {series,pitch,w,h,v,region,amb,recess,ctrl,currency,rate:rates[currency],hours:16,depth:series==='trans'&&/\b80\s*mm/i.test(t)?80:hw.size[2]}
  const flags = []
  if (series==='slim' && /(?:\b(?:6[6-9]|[7-9]\d)\s*°?C\s*internal|internal(?: temperature)?\s*(?:>|above)\s*65\s*°?C)/i.test(t)) flags.push('INTERNAL')
  if (en && !road) flags.push('EN')
  if (/UL\s*(48|62368)|\bUR\b/i.test(t)) flags.push('UL')
  if (psus>=15 || /30\s*mA|RCD|RCBO/i.test(t)) flags.push('RCD')
  if (series==='cob' && /spare modules?\s*:\s*[012]%/i.test(t)) flags.push('SPARE')
  if (series==='cob' && /magnetic/i.test(t)) flags.push('FRONT')
  if (series==='cob' && depth && +depth[1]<95) flags.push('DEPTH')
  if (pitch!==requested) flags.push('PITCH')
  if (/120\s*Hz|12[- ]?bit/i.test(t)||ctrl==='vx'&&/10[- ]?bit/i.test(t)) flags.push('SIGNAL')
  if (/low.latency|MX40|VX1000|4K/i.test(t)) flags.push('PORT')
  return {config,lots,portal,psus,requested,flags,traps:[...new Set([...flags,...designFlags(config)])],
    deadline:due?`${due[1]} (${due[2]})`:'',revision:issued?`Notice revised ${issued[1]} (confirm acknowledgement of this version)`:'',
    scenario:({cob:'indoor',stage:'rental',trans:'facade',vms:'traffic_vms'})[series]||'outdoor_dooh',
    jurisdiction:region==='EU'?'EU_UK':region,requestedStandards:[en?.[0],/\bCE\b/.test(t)&&'CE'].filter(Boolean),
    applicability:road?'road_vms':'not_applicable'}
}
function designFlags({series,v,region,amb,recess}) {
  const flags=[]
  if (v===277||v===480) flags.push('STEP')
  if (!(region==='US'?[120,208,240,277,480]:[230,400]).includes(v)) flags.push('VOLT')
  if (region==='US' && ['slim','fit','smart','trans'].includes(series)) flags.push('UL','NEC')
  if (series==='cob' && recess===0) flags.push('FRONT')
  if (series==='vms') flags.push('ROAD')
  if (series==='trans') flags.push('OPEN')
  if (amb>=55) flags.push(amb===55&&series==='slim'?'HEAT':'HOT')
  if (region==='EU') flags.push('RCD')
  return flags
}

export function routePorts(cols,rows,px,ctrl) {
  const {port,cap,outputs}=controllers[ctrl]
  const limit=Math.floor(port/px)
  if (!limit) throw new RangeError('Cabinet exceeds port capacity')
  const total=cols*rows*px
  const minimum=Math.ceil(cols*rows/limit)
  const rowCeiling=rows*Math.ceil(cols/limit)
  const candidates=[]
  for (let x=1;x<=Math.min(cols,limit);x++) {
    const y=Math.min(rows,Math.floor(limit/x))
    candidates.push({x,y,count:Math.ceil(cols/x)*Math.ceil(rows/y),waste:Math.ceil(cols/x)*x*Math.ceil(rows/y)*y-cols*rows})
  }
  const tile=candidates.sort((a,b)=>a.count-b.count||a.waste-b.waste||Math.abs(a.x-a.y)-Math.abs(b.x-b.y))[0]
  const chains=[]
  for (let r=0;r<rows;r+=tile.y) {
    for (let c=0;c<cols;c+=tile.x) {
      const width=Math.min(tile.x,cols-c), height=Math.min(tile.y,rows-r)
      chains.push(Array.from({length:width*height},(_,i)=>{
        const row=Math.floor(i/width)
        return [c+(row%2?width-1-i%width:i%width),r+row]
      }))
    }
  }
  const over=Math.max(0,total-cap)
  const boxes=Math.max(Math.ceil(chains.length/outputs),Math.ceil(cols*rows/Math.floor(cap/px)))
  return {chains,tile,minimum,rowCeiling,naive:Math.ceil(total/port),total,over,boxes,limit,port,cap,outputs}
}
export function branchSchedule(count,psu,peak,v,rcd) {
  const branchV=[277,480].includes(v)?208:v===400?230:v
  const amps=rcd?12.8:16
  const perBranch=Math.min(Math.floor(amps*branchV/peak),rcd?Math.floor(14/psu):Infinity)
  const branches=Math.ceil(count/perBranch)
  const split=Array.from({length:branches},(_,i)=>(Math.floor(count/branches)+Number(i<count%branches))*psu)
  return {branchV,branches,split,rcbos:rcd?branches:0,psus:count*psu,leakage:split.map(n=>n*6/10),maxPsus:14,peakKW:count*peak/1000}
}
const limits={w:[320,64000],h:[320,64000],amb:[-40,80],recess:[0,2000],rate:[0,100],hours:[0,24]}
function valid(key,value,c) {
  if (Object.hasOwn(limits,key)) return value>=limits[key][0]&&value<=limits[key][1]&&Number.isFinite(value)
  const hw=catalog[c.series]
  return ({series:Object.keys(catalog),pitch:Object.keys(hw.pixels),v:[120,208,230,240,277,400,480],ctrl:Object.keys(controllers),
    region:['US','EU','KSA','UAE'],currency:Object.keys(rates),depth:c.series==='trans'?[75,80]:[hw.size[2]]})[key].includes(value)
}
export function readHash(hash,base) {
  const params=new URLSearchParams(hash.replace(/^#/,''))
  const config={...base}
  const rejected=[]
  for (const key of Object.keys(base)) {
    if (!params.has(key)) continue
    const raw=params.get(key)
    const value=typeof base[key]==='number'?Number(raw):raw
    if (!raw.trim()||!valid(key,value,config)) rejected.push(key)
    else config[key]=value
  }
  if (config.series!==base.series) {
    const hw=catalog[config.series]
    if (!Object.hasOwn(hw.pixels,config.pitch)) config.pitch=defaults[config.series]
    if (!params.has('depth')||rejected.includes('depth')) config.depth=hw.size[2]
  }
  return {config,rejected,warning:rejected.length?'INVALID_HASH_PARAM_SANITIZED':'',projectRef:(params.get('projectRef')||'').replace(/[\x00-\x1F]/g,'').slice(0,42)}
}
export function computeRfpPlan(c) {
  if (!Object.hasOwn(catalog,c.series)) throw new RangeError('Unknown series')
  const hw=catalog[c.series]
  for (const key of [...Object.keys(limits),'v','region','currency','pitch','ctrl','depth']) {
    if (!valid(key,c[key],c)) throw new RangeError(`Check ${key}`)
  }
  const [cw,ch]=hw.size, [pw,ph]=hw.pixels[c.pitch]
  const cols=Math.floor(c.w/cw),rows=Math.floor(c.h/ch)
  if (!cols||!rows||cols>64||rows>64) throw new RangeError('1–64 × 1–64 · mm')
  const count=cols*rows,width=cw*cols,height=ch*rows,area=width*height/1e6
  const nx=cols*pw,ny=rows*ph
  const unit=Math.floor(Math.min(nx/16,ny/9,240)),ax=unit*16,ay=unit*9
  const crop=[Math.floor((nx-ax)/2),Math.ceil((nx-ax)/2),Math.floor((ny-ay)/2),Math.ceil((ny-ay)/2)]
  const signal=routePorts(cols,rows,pw*ph,c.ctrl)
  const electric=branchSchedule(count,hw.psu,hw.peak,c.v,c.region!=='US')
  const kg=round(hw.kg*count),lb=round(kg/0.45359237)
  const volume=area*c.depth/1000*hw.pack[0],gross=kg*hw.pack[1]
  const freight=volume<12&&gross<4000?'LCL':volume<=27.5&&gross<=18000?'20GP':`${Math.ceil(Math.max(volume/66,gross/22000))} × 40HQ`
  const kwh=count*hw.avg*c.hours*365*5/1000
  const cost=(kwh*c.rate).toFixed(2)
  const flags=designFlags(c)
  if (signal.naive<signal.chains.length||c.ctrl==='hdr') flags.push('PORT')
  if (signal.boxes>1) flags.push('CAP')
  const heat=c.series==='slim'&&c.amb<=55?[[45,100,6500],[50,90,5850],[55,80,5200]].find(([t])=>c.amb<=t):null
  const openArea=c.series==='trans'?round(area*0.4136):0
  const controller=controllers[c.ctrl].name
  const title=`${hw.name} P${c.pitch}`
  const schedule=`${title} · ${cols} × ${rows} = ${count} · ${width} × ${height} mm · ${nx} × ${ny} px · ${kg} kg · ${controller} × ≥${signal.boxes} · ${signal.chains.length} × 1G`
  const power=`${electric.branches} × ${electric.branchV} V · ${electric.peakKW} kW · ${electric.rcbos} × 30 mA RCBO`
  const basis=`Supply ${schedule}. Unit ${cw} × ${ch} × ${c.depth} mm. Centre ${ax} × ${ay} px. ${hw.service} ${power}. ${flags.filter(f=>['STEP','HEAT','HOT','CAP','VOLT'].includes(f)).map(f=>alerts[f]).join(' ')}`
  const csi=`CSI MasterFormat · Coordinate 10 14 63 Electronic Message Signage where applicable. Clarify any 11 52 13 Projection Screens reference before substitution.\n${basis} ${flags.includes('UL')?alerts.UL+' '+alerts.NEC:''} Submit structural and electrical drawings. Obtain a site-specific wind and support review by a licensed engineer.`
  const ted=`EU TED · Clarify CPV 31527260-6 (Lighting systems) against the buyer’s display scope.\n${basis} ${c.series==='vms'?'':alerts.EN} ${electric.rcbos?alerts.RCD:''} Five-year energy at ${c.hours} h/day × ${c.currency} ${c.rate}/kWh = ${c.currency} ${cost}.`
  const b=s=>`<bdi dir="ltr">${s}</bdi>`
  const gcc=`<div dir="rtl" lang="ar">توريد شاشة ${b(title)} بمصفوفة ${b(`${cols} × ${rows}`)} وأبعاد ${b(`${width} × ${height} mm`)} ومقاس الوحدة ${b(`${cw} × ${ch} mm`)} ودقة ${b(`${nx} × ${ny} px`)} ووزن ${b(kg+' kg')}. يلزم تقديم مخطط التوصيل ${b(controller)} بعدد وحدات لا يقل عن ${b(signal.boxes)}. ${c.region==='KSA'||c.region==='UAE'?b('230/400 V '+(c.region==='KSA'?60:50)+' Hz · SPD Type 2'): 'تُراجع تغذية الموقع قبل الاعتماد.'} ${b(power)}. ${flags.includes('STEP')?'يلزم محول خافض للجهد قبل التوصيل.':''} ${flags.includes('HEAT')?`تأكيد الحماية ${b('IP66')} وخفض السطوع من ${b('6,500 nits')} إلى ${b('5,200 nits')} عند ${b('55°C')} بأمر ${b('80%')} مع تقرير اختبار حراري.`:''}${openArea?'نسبة الفتح الفعلية '+b('41.36%')+' مقابل النسبة الاسمية '+b('50%'):''}${c.series==='cob'?'الصيانة من الأمام بأداة شفط مزدوجة.':''}</div>`
  return {c,hw,cols,rows,count,width,height,area,nx,ny,ax,ay,crop,signal,electric,kg,lb,volume,gross,freight,kwh,cost,flags,heat,openArea,controller,title,schedule,power,csi,ted,gcc,pitchUm:round(cw*1000/pw)}
}

const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
function imperial(mm) {
  const centi=Math.round(mm*100/25.4)
  return `${Math.floor(centi/1200)}′ ${((centi%1200)/100).toFixed(2)}″`
}
export function renderElevationSvg(p,ref='') {
  const {cols,rows,width,height,nx,ny,ax,ay,crop,signal}=p
  const scale=Math.min(792/width,378/height)
  const w=width*scale,h=height*scale,x=492-w/2,y=244-h/2,dx=w/cols,dy=h/rows
  const text=(x,y,s,size=15,a='middle')=>`<text direction="ltr" unicode-bidi="isolate" x="${x}" y="${y}" text-anchor="${a}" font-size="${size}">${xml(s)}</text>`
  const colors=['#087252','#2755a6','#8e4b91','#a54c16']
  const cells=[],lines=[]
  const u=Math.min(dx,dy,64)
  signal.chains.forEach((chain,i)=>{
    const color=colors[(i+Math.floor(i/cols))%4]
    const pts=chain.map(([c,r])=>{
      cells.push(`<rect x="${x+c*dx}" y="${y+r*dy}" width="${dx}" height="${dy}" fill="${color}" fill-opacity=".065"/>`)
      return [round(x+(c+.5)*dx),round(y+(r+.5)*dy)]
    })
    const [a,b]=pts[0],[ex,ey]=pts.at(-1)
    lines.push(`<g id="P${i+1}" fill="${color}"><polyline points="${pts.join(' ')}" stroke="${color}" stroke-width="${u*.048}" fill="none"/><circle cx="${ex}" cy="${ey}" r="${u*.075}"/><rect x="${a-u*.34}" y="${b-u*.17}" width="${u*.68}" height="${u*.34}" rx="${u*.08}"/><g fill="white">${text(a,b+u*.06,'P'+(i+1),u*(i>=99?.14:.19))}</g></g>`)
  })
  const active=`M${x+w*crop[0]/nx} ${y+h*crop[2]/ny}h${w*ax/nx}v${h*ay/ny}h-${w*ax/nx}Z`
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="960" height="538" viewBox="0 0 960 538" role="img" direction="ltr" font-family="Consolas,monospace" fill="#18332c">
<title>${p.title} · ${cols} × ${rows} · ${xml(ref)}</title>
<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#748a80"/></pattern></defs>
<g id="layer-sheet"><rect width="960" height="538" fill="white"/></g>
<g id="layer-grid" stroke="#809990" stroke-width=".8">${cells.join('')}</g>
<g id="layer-uhd-crop"><path d="M${x} ${y}h${w}v${h}h-${w}Z ${active}" fill="url(#hatch)" fill-rule="evenodd"/><path d="${active}" stroke="#173f32" stroke-width="2" stroke-dasharray="7 4" fill="none"/></g>
<g id="layer-port-snake">${lines.join('')}</g>
<g id="layer-dimensions"><path stroke="#486359" fill="none" d="M${x} 29V47M${x} 38h${w}v-9v18M48 ${y}h20m-10 0v${h}h10h-20"/>${text(492,26,`${width} mm [${imperial(width)}] · ${nx} px`,18)}<g transform="translate(42 244) rotate(-90)">${text(0,0,`${height} mm [${imperial(height)}] · ${ny} px`,17)}</g></g>
<g id="layer-titleblock"><path stroke="#b3c6bd" d="M20 455H940"/>${text(24,485,`${p.title} · ${cols} × ${rows} · ${p.kg} kg`,17,'start')}${text(936,485,`${p.controller} · P1–P${signal.chains.length} · ≥${signal.boxes}×`,16,'end')}${text(24,516,`16:9  ${ax} × ${ay} px · L/R ${crop[0]}/${crop[1]} · T/B ${crop[2]}/${crop[3]}`,15,'start')}${text(936,516,ref||'Chipshow   /   A–01',14,'end')}</g></svg>`.replace(/<g id="layer-([\w-]+)"/g,'<g id="layer-$1" inkscape:groupmode="layer" inkscape:label="$1"')
}
export function toStandaloneSvg(plan,ref='') {
  return '<?xml version="1.0" encoding="UTF-8"?>\n'+renderElevationSvg(plan,ref)
}
