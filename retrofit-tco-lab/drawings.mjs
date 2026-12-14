const green='#00613A', ink='#0F172A', slate='#475569'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const n=v=>Number(v.toFixed(4))
const label=(x,y,s,size=15,color=ink,anchor='middle')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="600" fill="${color}">${esc(s)}</text>`
const rect=(x,y,w,h,fill,stroke='none',weight=1)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`
const path=(d,color=green,w=1)=>`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`
const wrap=(w,h,title,body,physical=false)=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" direction="ltr" font-family="system-ui,sans-serif" viewBox="0 0 ${w} ${h}"${physical?` width="${w}mm" height="${h}mm"`:''}><title>${esc(title)}</title>${body}</svg>`
const hatch=(id,pitch)=>`<defs><pattern id="${id}" width="${pitch}" height="${pitch}" patternUnits="userSpaceOnUse"><path d="M0 ${pitch}L${pitch} 0" stroke="#94a3b8" stroke-width="${pitch/7}"/></pattern></defs>`
function grid(plan,x,y,k,detail){
  const {geometry:g,product:p,input:{installation:i}}=plan
  const w=p.width_mm*k,h=p.height_mm*k
  let cells=''
  for(let r=0;r<g.rows;r++)for(let c=0;c<g.cols;c++){
    const a=x+c*(p.width_mm+i.gx)*k,b=y+r*(p.height_mm+i.gy)*k
    cells+=rect(a,b,w,h,detail?'#e2f3ed':'#f0faf6','#175748',detail?1.3:0.6)
    if(detail && w>45 && h>30) cells+=path(`M${a+5} ${b+11}v-6h6 M${a+w-5} ${b+h-11}v6h-6`,'#679588')
    if(detail && w>52 && h>35) cells+=label(a+w/2,b+h/2+4,`${String.fromCharCode(65+r)}${c+1}`,12,'#376858')
  }
  return cells
}
function dim(x,y,len,value,vertical=false,size=16){
  const tick=size*.33
  const line=path(`M0 0H${len}M0 -${tick*2}v${tick*4}M${len} -${tick*2}v${tick*4}M-${tick} ${tick}l${2*tick} -${2*tick}M${len-tick} ${tick}l${2*tick} -${2*tick}`,green,size/14)
  return `<g transform="translate(${x} ${y}) rotate(${vertical?-90:0})">${line}${label(len/2,-size*.6,value,size,green)}</g>`
}

// Model space is 1:1 mm. The section origin is offset from the front view.
export function drawing(plan){
  const {geometry:g,product:p,input:{opening:o,installation:i}}=plan
  const s=Math.max(18,o.width/65,o.height/42)
  const x=s*5,y=s*6,face=x+o.width+6*s,back=face+i.bracket+i.cable
  const depth=i.bracket+i.cable+p.depth_mm
  const layer=(id,body)=>`<g id="layer-${id}">${body}</g>`
  return wrap(Math.ceil(face+Math.max(depth,i.recess)+12*s),Math.ceil(o.height+12*s),p.model,
    hatch('cut',s/2)+
    layer('opening',rect(x,y,o.width,o.height,'none',ink,2))+
    layer('cabinet',grid(plan,x+g.left,y+g.top,1,false))+
    layer('trim',`<path fill="#cbd5e1" fill-rule="evenodd" d="M${x} ${y}h${o.width}v${o.height}h-${o.width}Z M${x+g.left} ${y+g.top}h${g.width}v${g.height}h-${g.width}Z"/>`)+
    layer('support',rect(face,y+g.top,i.bracket,g.height,'#94a3b8',slate))+
    layer('section',rect(face-2*s,y,2*s,o.height,'url(#cut)',slate)+rect(back,y+g.top,p.depth_mm,g.height,'#cdebe0',green)+
      path(`M${face+i.recess} ${y-s}v${o.height+2*s}`,ink))+
    layer('dimension',dim(x,y-2*s,o.width,o.width+' mm',false,s)+dim(x-2*s,y+o.height,o.height,o.height+' mm',true,s)+
      dim(x+g.left,y+o.height+2*s,g.width,n(g.width)+' mm',false,s)+dim(x+o.width+3*s,y+g.top+g.height,g.height,n(g.height)+' mm',true,s)+dim(face,y-2*s,depth,n(depth)+' mm',false,s))+
    layer('annotation',label(x,y-4*s,p.model+' / '+g.cols+' × '+g.rows,s,ink,'start')+
      label(x,y+o.height+4*s,`L/R ${g.left}/${g.right}   T/B ${g.top}/${g.bottom} mm`,s,ink,'start')+
      label(face-2*s,y+o.height+2*s,`Δ ${g.projection} mm`,s,ink,'start')),true)
}

export function elevation(plan,l,mobile){
  const {geometry:g,product:p,input:{opening:o,installation:i}}=plan
  const w=mobile?356:940,h=mobile?490:414
  const k=Math.min((mobile?262:565)/o.width,(mobile?164:276)/o.height)
  const cx=mobile?178:345,cy=mobile?148:215
  const a=o.width*k,b=o.height*k,x=cx-a/2,y=cy-b/2
  const X=x+g.left*k,Y=y+g.top*k
  const size=mobile?14:16
  const sx=mobile?174:802, sy=mobile?392:cy, sh=mobile?96:256
  const depth=i.bracket+i.cable+p.depth_mm
  const u=Math.min(1.2,90/Math.max(i.recess,depth)),wall=sx-24
  const face=wall+(i.bracket+i.cable)*u,top=sy-sh/2
  const section=hatch('wall',7)+rect(wall-32,top-9,32,sh+18,'url(#wall)',slate)+
    rect(wall,top,i.bracket*u,sh,'#cbd5e1',slate)+rect(face,top,p.depth_mm*u,sh,'#cdebe0',green,1.5)+
    [top+sh*.18,top+sh*.8].map(q=>path(`M${wall-18} ${q}H${face}v9H${wall}`,ink,2)).join('')+
    dim(wall,top-14,depth*u,n(depth)+' mm',false,size)+
    label(sx,top+sh+32,`Δ ${n(g.projection)} mm`,size,green)
  const front=rect(x,y,a,b,'#d3dfe3',ink,2)+grid(plan,X,Y,k,true)+
    dim(x,y-15,a,o.width+' mm',false,size)+dim(x-15,y+b,b,o.height+' mm',true,size)+
    dim(X,y+b+32,g.width*k,g.width+' mm',false,size)+dim(x+a+30,Y+g.height*k,g.height*k,g.height+' mm',true,size)
  return wrap(w,h,l.front+' / '+l.section,
    label(cx,19,l.front,size,slate)+label(sx,mobile?290:19,l.section,size,slate)+front+section+
    (mobile?'':path('M681 0V402','#e2e8f0')))
}

export function costChart(plan,l,mobile){
  const {years}=plan.cost.value, currency=plan.input.tariff.currency
  const w=mobile?350:920,h=mobile?264:310
  const max=Math.max(1,...years.flatMap(v=>[v.legacy,v.proposed]))
  const compact=v=>new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:2}).format(v)
  const x=i=>65+(w-145)*i/5,y=v=>h-40-(h-84)*v/max
  let body=label(12,18,currency,14,slate,'start')
  for(let i=0;i<=4;i++){
    const value=max*i/4
    body+=path(`M65 ${y(value)}H${w-66}`,'#dce5e9')+label(58,y(value)+4,compact(value),12,slate,'end')
  }
  for(const {year} of years) body+=label(x(year),h-18,year,14,slate)
  const close=Math.abs(y(years[5].legacy)-y(years[5].proposed))<21
  for(const key of ['legacy','proposed']){
    const old=key==='legacy',color=old?slate:green,v=years[5][key]
    const coords=years.map(row=>[x(row.year),y(row[key])])
    const shift=close ? ((years[5].legacy>=years[5].proposed)===old ? -12 : 12) : 0
    body+=`<g stroke-dasharray="${old?'6 4':'none'}">${path('M'+coords.map(c=>c.join(' ')).join('L'),color,3)}</g>`
    body+=coords.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="${color}"/>`).join('')
    body+=label(w-70,y(v)+shift+4,compact(v),13,color,'start')
  }
  return wrap(w,h,l.cost+' / '+currency,body)
}

export function cameraChart(plan,l,mobile){
  const {axes}=plan.optics.value,d=plan.input.optics.distance
  const w=mobile?350:920
  const max=Math.max(d,...axes.flatMap(a=>[a.acuity,a.nyquist]))
  const x=v=>42+(w-90)*v/max
  let body=''
  for(const [i,a] of axes.entries()){
    const y=53+i*92
    body+=label(16,y+4,i?'V':'H')+path(`M42 ${y}H${w-48}`,'#cbd5e1',2)
    body+=path(`M42 ${y-6}H${x(a.nyquist)}`,green,5)+path(`M42 ${y+6}H${x(a.acuity)}`,slate,5)
    body+=label(x(a.nyquist),y-18,a.nyquist.toFixed(2)+' m',13,green)+label(x(a.acuity),y+30,a.acuity.toFixed(2)+' m',13,slate)
    body+=path(`M${x(d)} ${y-12}v24`,ink,2)
  }
  return wrap(w,196,l.camera+' / Nyquist / 1′',body)
}