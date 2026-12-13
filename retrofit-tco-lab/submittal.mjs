const encoder=new TextEncoder()
const encode=text=>encoder.encode(text)
const join=chunks=>{
  const out=new Uint8Array(chunks.reduce((sum,chunk)=>sum+chunk.length,0))
  let offset=0
  for(const chunk of chunks){
    out.set(chunk,offset)
    offset+=chunk.length
  }
  return out
}
export function ascii(text){
  const clean=text.replaceAll('×','x').replaceAll('²','^2').replace(/[‐‑‒–—−]/g,'-')
    .replaceAll('€','EUR').replaceAll('£','GBP').replaceAll('¥','JPY').replaceAll('₩','KRW')
    .replaceAll('·','/').replaceAll('°',' deg ').replaceAll('µ','u').replaceAll('§','Sec. ')
  if(/[^\x20-\x7e]/.test(clean)) throw Error('Use the shaped header for native text: '+text)
  return clean.replace(/[\\()]/g,'\\$&')
}
export async function banner(title,rtl){
  const canvas=document.createElement('canvas')
  canvas.width=2160
  canvas.height=180
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#00613a'
  ctx.fillRect(0,0,2160,180)
  ctx.font='600 70px system-ui'
  ctx.direction=rtl?'rtl':'ltr'
  ctx.textAlign='start'
  ctx.fillStyle='white'
  ctx.fillText(title,rtl?2090:70,112,2020)
  const rgba=ctx.getImageData(0,0,2160,180).data
  const rgb=new Uint8Array(2160*180*3)
  for(let i=0,j=0;i<rgba.length;i+=4){rgb[j++]=rgba[i];rgb[j++]=rgba[i+1];rgb[j++]=rgba[i+2]}
  const buf=await new Response(new Blob([rgb]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()
  return new Uint8Array(buf)
}

const num=v=>Number(v.toFixed(3))
export function clause(a,l){
  const {geometry:g,product:p,canvas:{value:c}}=a
  const spec=`${p.model} / ${g.cols} x ${g.rows} / ${g.width} x ${g.height} mm / ${c.width} x ${c.height} px`
  return `Provide ${g.count} units of ${p.model}. Arrange ${g.cols} columns and ${g.rows} rows. Allow ${g.kg} kg before supports. Check the anchors, the load capacity and the power supply. Confirm configuration compliance report at quote.\n\n${l.size} · \u2066${spec}\u2069\n${l.verify}`
}

function content(a,image){
  const {geometry:g,product:p,input:i,canvas:{value:c},load,cost,electrical,optics}=a
  const {opening:o,operation:op,tariff:t}=i
  let y=735,body=''
  function line(text,heading=false){
    const fontSize=Math.min(heading?13:10,880/text.length)
    body+=`BT ${heading?'0 .32 .2':'.06 .10 .17'} rg /F ${fontSize} Tf 42 ${y} Td (${ascii(text)}) Tj ET\n`
    y-=heading?21:16
  }
  if(image) body+='q 516 0 0 43 40 766 cm /Banner Do Q\n'
  else body+='BT 0 .32 .2 rg /F 18 Tf 42 781 Td (Chipshow LED Retrofit & 5-Year Cost Studio) Tj ET\n'
  line(`Chipshow    /    ${p.model}    /    ${p.as_of}`,true)
  line(`Opening ${o.width} × ${o.height} mm    /    Array ${g.cols} × ${g.rows} = ${g.count} units    /    Installed ${g.width} × ${g.height} mm`)
  line(`Trim L/R ${g.left} / ${g.right} mm    T/B ${g.top} / ${g.bottom} mm    /    Projection ${g.projection} mm`)
  if(a.flags.includes('short')) line(`Next column / row short by ${g.shortfall.width} / ${g.shortfall.height} mm`)
  line(`Native ${c.width} × ${c.height} px    /    ${c.loss?'Resolution drops. Target pitch <= '+num(c.requiredPitch)+' mm':'Verify source mapping.'}`)
  line(`Existing ${g.legacyKg} kg    /    New ${g.kg} kg before supports    /    ${load.status==='known'?'Net removed '+num(load.value.deltaKg)+' kg':'Support mass required'}`)
  line(p.service)
  line('Review anchorage, substrate and access. ADA 307.2 screen 100 mm (4 in = 101.6 mm). Check DIN 18040-1.')
  line(`Substrate ${i.installation.substrate} / Circulation path ${i.installation.path} / Lower edge ${i.installation.mountHeight===null?'unknown':i.installation.mountHeight+' mm'} / ${a.flags.includes('review')?'Review protrusion':'Verify clearances'}`)
  y-=10
  line(`5-year cost    /    ${t.region_id}    /    ${t.currency}    /    ${op.rate} per kWh`,true)
  if(cost.status==='known'){
    const v=cost.value
    line(`${v.mode==='tco'?'Installed cost + maintenance + energy':'Energy only'}    /    ${v.hours} h per year    /    COP ${op.cop}    /    Display delta ${num(v.displayDelta)} kWh over 5 years`)
    line(`Typical ${v.old.watts} -> ${v.led.watts} W    /    LED heat ${num(v.led.heat)} BTU/h    /    Cooling ${num(v.led.cooling)} kWh per year`)
    if(v.mode==='tco') line(`Installed ${op.oldCapital} -> ${op.newCapital} / Annual maintenance ${op.oldMaintenance} -> ${op.newMaintenance}`)
    for(const r of v.years) line(`Year ${r.year}      Existing  ${r.legacy.toFixed(2)}      LED  ${r.proposed.toFixed(2)}      Savings  ${r.savings.toFixed(2)}`)
  }else line('Required: '+cost.fields.join(', '))
  y-=10
  line(`Single-phase supply    /    ${i.electrical.voltage} V    /    PF ${i.electrical.pf}    /    ${t.code}`,true)
  if(electrical.status==='known'){
    const b=electrical.value
    line(`Peak ${b.maxW} W    /    ${num(b.amps)} A    /    Design ${num(b.sizing)} A    /    ${b.circuits} branches at ${i.electrical.breaker} A`)
    line(`${b.psus} PSUs    /    30 mA RCD study < 9 mA    /    Largest branch ${num(b.branchA)} A and ${b.branchUa/1000} mA`)
  }else line('Review branch capacity: '+electrical.fields.join(', '))
  if(a.flags.includes('check277')) line(`${i.electrical.voltage} V > 240 V PSU ceiling: require step-down transformer or verify PSU voltage rating.`)
  line('Verify inrush, earth leakage, SPD selection and circuit protection on site.')
  y-=10
  line('Camera test and ambient light',true)
  if(optics.status==='known'){
    const v=optics.value
    line(`Lens ${i.optics.focal} mm   /   Sensor ${i.optics.sensor} µm   /   Range ${i.optics.distance} m   /   1/${i.optics.shutter} s`)
    v.axes.forEach((axis,j)=>line(`${j?'V':'H'}    Pitch ${num(axis.pitch)} mm    /    1 arcmin ${num(axis.acuity)} m    /    Nyquist ${num(axis.nyquist)} m    /    ${num(axis.samples)} samples per pitch`))
    line(`${v.white} nits    /    ${v.contrast===null?'Transparent - no diffuse ACR':'ACR '+num(v.contrast)}    /    ${v.periods===null?'Confirm refresh rate':num(v.periods)+' refresh periods'}`)
    if(a.flags.includes('hot')) line('55°C high ambient: 80% luminance. Power basis unchanged.')
    line('Test focus, scan, PWM and rolling shutter with the actual camera.')
  }else line('Required: '+optics.fields.join(', '))
  if(y<60) throw Error('Submittal content exceeds A4 area')
  y=42
  line(p.compliance+'     /     Chipshow     /     1 of 1')
  return encode(body)
}

const stream=(attrs,bytes)=>join([encode(`<< ${attrs} /Length ${bytes.length} >>\nstream\n`),bytes,encode('\nendstream')])
export function pdf(plan,flateRgb=null){
  const image=flateRgb!==null
  const objects=[
    encode('<< /Type /Catalog /Pages 2 0 R >>'),
    encode('<< /Type /Pages /Count 1 /Kids [3 0 R] >>'),
    encode(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F 4 0 R >> ${image?'/XObject << /Banner 6 0 R >>':''} >> /Contents 5 0 R >>`),
    encode('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),
    stream('',content(plan,image))
  ]
  if(image) objects.push(stream('/Type /XObject /Subtype /Image /Width 2160 /Height 180 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode',flateRgb))
  const header=encode('%PDF-1.4\n%âãÏÓ\n'),parts=[header]
  let position=header.length,xref=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`
  objects.forEach((obj,index)=>{
    const record=join([encode(`${index+1} 0 obj\n`),obj,encode('\nendobj\n')])
    xref+=String(position).padStart(10,'0')+' 00000 n \n'
    parts.push(record)
    position+=record.length
  })
  parts.push(encode(`${xref}trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${position}\n%%EOF`))
  return join(parts)
}