import { chromium } from 'playwright'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import {checkExperience} from './experience.mjs'

const args=process.argv.slice(2)
const file=resolve('Chipshow_CMAX_Lumiere.html')
const html=await readFile(file,'utf8')
assert.equal(html,await readFile('dist/index.html','utf8'),'Root HTML differs from the build')
assert(!/<script[^>]*src=|<link[^>]*stylesheet|url\(\s*['"]?https?:/.test(html))
assert.match(html,/<html lang="en">/)
const title='Chipshow C-MAX-A COB 640×480 mm — Interactive 3D Engineering Showcase'
const description='Inspect the Chipshow C-MAX-A COB 640×480×70 mm indoor fine-pitch LED cabinet in real-time 3D: die-cast magnesium honeycomb chassis, vacuum front-service module extraction, exploded thermal-optical layers, 4×3 executive wall, and anti-glare comparison.'
const canonical='https://www.chipshow.com/3d-lab/c-max-a-cob/'
assert(html.includes('<title>'+title+'</title>'))
assert(html.includes('<meta name="description" content="'+description+'">'))
assert(html.includes('<link rel="canonical" href="'+canonical+'">'))
for(const [key,value] of Object.entries({title,description,type:'website',url:canonical}))
  assert(html.includes('<meta property="og:'+key+'" content="'+value+'">'),key)
assert(html.includes('<link rel="alternate" type="text/markdown" href="/3d-lab/c-max-a-cob.md">'))
const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph']
const [app,model,cabinet]=['webapp','model','product'].map(id=>graph.find(node=>node['@id']===canonical+'#'+id))
assert.equal(app['@type'],'WebApplication')
assert.equal(app.about['@id'],model['@id'])
assert.equal(model['@type'],'3DModel')
assert.equal(model.about['@id'],cabinet['@id'])
assert.equal(cabinet['@type'],'Product')
assert.equal(cabinet.brand.name,'Chipshow')
assert.equal(cabinet.model,'C-MAX-A COB')
assert.deepEqual([cabinet.width.value,cabinet.height.value,cabinet.depth.value],[640,480,70])
assert.deepEqual(cabinet.additionalProperty.map(p=>p.value),['640×480×70 mm','4:3','2560×1440 mm (16:9)','Die-cast magnesium honeycomb chassis','Vacuum front service','COB anti-glare'])
if(args.includes('--skip-browser-in-sandbox')) {
  console.log('Standalone structure OK. Browser checks skipped.')
  process.exit(0)
}
const base=args.find(a=>a.startsWith('http')) || pathToFileURL(file).href
const out=args.find(a=>a.startsWith('--dir='))?.slice(6) || '.visual'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
const page=await browser.newPage({viewport:{width:1440,height:900}, deviceScaleFactor:1})
const errors=[],warnings=[]
page.on('console',m=>{
  if(['error','warning'].includes(m.type())) console.log(m.type(),m.text().slice(0,2500))
  if(m.type()==='error') errors.push(m.text())
  if(m.type()==='warning') warnings.push(m.text())
})
page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
page.on('requestfailed',r=>errors.push(r.url()))
page.on('request',r=>{
  if(base.startsWith('file:') && !r.url().startsWith('data:') && r.url().split('?')[0]!==base)
    errors.push('External request '+r.url())
})
const stats={url:base,channel:'chrome',version:browser.version(),viewport:page.viewportSize(),fps:{},screenshots:[],errors,warnings}
const click=selector=>page.locator(selector).click({timeout:4000})
const mode=m=>click('[data-mode='+m+']')
const menu=m=>click('[data-menu='+m+']')
const view=async v=>{await menu('views');await click('[data-view='+v+']')}
const shot=async(name,wait=1300)=>{
  await page.waitForTimeout(wait)
  assert.deepEqual(errors,[])
  const layout=await page.evaluate(()=>({
    overflow:document.documentElement.scrollWidth-innerWidth,
    enHanzi:document.documentElement.lang==='en' && /[\u4e00-\u9fff]/.test(document.body.innerText)
  }))
  assert.deepEqual(layout,{overflow:0,enHanzi:false},name)
  await page.screenshot({path:out+'/'+name+'.png',timeout:12000})
  stats.screenshots.push(name)
  console.log(name)
}
const measure=async key=>{
  stats.fps[key]=await page.evaluate(async()=>{
    const start=performance.now()
    let n=0,now=start
    while(now-start<2000) {
      now=await new Promise(requestAnimationFrame)
      n++
    }
    return +(1000*(n-1)/(now-start)).toFixed(1)
  })
  console.log('fps',key,stats.fps[key])
}
try {
  const start=performance.now()
  await page.goto(base)
  await page.waitForFunction(()=>document.querySelector('#scene').width>500)
  stats.gpu=await page.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2')
    return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
  })
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
  stats.startupMs=Math.round(performance.now()-start)
  console.log(stats.gpu,stats.startupMs)
  await shot('01-pair',800)
  await measure('pair')
  if(base.startsWith('http')){
    stats.millimetres=await page.evaluate(async()=>(await import('/scripts/measure.ts')).envelopes())
    console.log(stats.millimetres)
    assert.deepEqual(stats.millimetres,[[640,480,70],[2560,1440,70]])
  }
  if(args.includes('--spin')){
    await click('#spin')
    for(let i=0;i<5;i++) {
      await measure('spin'+i)
      await shot('spin'+i,100)
    }
  } else if(args.includes('--room')){
    await menu('env')
    await click('[data-room="1"]')
    await shot('room',2400)
    await measure('room')
    await view('cut')
    await shot('cut',2600)
    await measure('cut')
  } else if(!args.includes('--quick')) {
    await mode('single')
    await shot('02-single')
    await view('front')
    await shot('02-front')
    await view('back')
    await shot('03-rear')
    await measure('rear')
    await page.mouse.move(735,400)
    await page.mouse.down()
    await page.mouse.move(632,360,{steps:10})
    await page.mouse.up()
    await shot('03-rear-oblique',720)
    await view('side')
    await shot('04-side')
    await view('top')
    await shot('05-top')
    await view('service')
    await shot('06-service',1930)
    await measure('service')
    await click('#maintain')
    await shot('06-replaced',1800)
    await view('cut')
    await shot('07-exploded',1870)
    await click('#scene')
    await shot('08-layers',200)
    await measure('layers')
    await menu('layers')
    await page.locator('#spread').press('Home')
    await page.locator('#spread').press('PageUp')
    await page.locator('#spread').press('PageUp')
    await page.locator('#spread').press('PageUp')
    await page.locator('#spread').press('PageUp')
    await page.locator('#spread').press('PageUp')
    assert.equal(await page.locator('#percent').innerText(),'50%')
    await shot('08-half')
    await click('#pack')
    await mode('wall')
    await shot('09-wall',2600)
    await measure('wall')
    await menu('content')
    await click('[data-content="1"]')
    await shot('10-rgb')
    await menu('content')
    await click('[data-content="2"]')
    await shot('11-data')
    await menu('content')
    await click('[data-content="0"]')
    await menu('light')
    await page.locator('#lux').press('End')
    await click('[data-ag="2"]')
    await shot('12-optics')
    await page.locator('#lux').press('Home')
    assert.equal(await page.locator('#reading').innerText(),'50 lx')
    await shot('12-dim')
    await page.locator('#lux').press('End')
    await click('[data-ag="0"]')
    await menu('env')
    await click('[data-room="1"]')
    await shot('13-room',1800)
    await measure('room')
    await view('back')
    await shot('13-wall-back',1400)
    await measure('wallBack')
    await menu('content')
    await click('[data-content="3"]')
    await shot('13-off')
    await menu('content')
    await click('[data-content="0"]')
    await menu('env')
    await click('[data-room="0"]')
    await mode('pair')
    await page.setViewportSize({width:1366,height:768})
    await shot('14-notebook',2600)
    await click('#spin')
    await shot('14-spin',1080)
    await measure('spin')
    await click('#reset')
    await click('#zoomIn')
    await click('#zoomOut')
    await click('#fullscreen')
    assert(await page.evaluate(()=>!!document.fullscreenElement))
    await click('#fullscreen')
    await page.setViewportSize({width:390,height:844})
    await shot('14-mobile',2300)
    stats.experience=[]
    for(const viewport of [{width:390,height:844},{width:1440,height:900}]) {
      await page.setViewportSize(viewport)
      stats.experience.push(await checkExperience(page,base,shot))
    }
  }
  assert.deepEqual(errors,[])
  await writeFile(out+'/chrome.json',JSON.stringify(stats,null,2))
} finally {
  await browser.close()
}
