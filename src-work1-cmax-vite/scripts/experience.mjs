import assert from 'node:assert/strict'

async function checkLanguage(page,lang) {
  const state=await page.evaluate(()=>{
    const hanzi=/[\u4e00-\u9fff]/g
    const attributes=[...document.querySelectorAll('[title],[aria-label]')].map(n=>n.title+n.ariaLabel)
    const dock=document.querySelector('.dock').getBoundingClientRect()
    return {
      lang:document.documentElement.lang,
      selected:document.querySelector('[data-lang][aria-pressed=true]').dataset.lang,
      hanzi:(document.body.innerText.match(hanzi)||[]).length,
      attributeHanzi:(attributes.join('').match(hanzi)||[]).length,
      overflow:document.documentElement.scrollWidth-innerWidth,
      dockOffset:Math.abs(dock.left+dock.right-innerWidth)/2
    }
  })
  assert.equal(state.lang,lang==='zh'?'zh-CN':'en')
  assert.equal(state.selected,lang)
  assert.equal(state.hanzi>0,lang==='zh')
  assert.equal(state.attributeHanzi>0,lang==='zh')
  assert.equal(state.overflow,0)
  assert(state.dockOffset<1,'Off-center dock at '+page.viewportSize().width+'px')
  return state
}

// Observe real frames and the same controls a visitor sees. No clock overrides.
async function observeTour() {
  const get=id=>document.getElementById(id)
  const chapters=[],spacing=new Set(),light=new Set()
  const start=await new Promise(requestAnimationFrame)
  let now=start,frames=0
  while(get('tour').ariaPressed==='true') {
    const name=get('cue').querySelector('span').textContent
    if(name!==chapters.at(-1)?.name) {
      chapters.push({name,start:now,frames:0,mode:document.querySelector('[data-mode][aria-pressed=true]').dataset.mode})
      if(/[\u4e00-\u9fff]/.test(document.body.innerText)) throw Error('Hanzi during English tour at '+name)
      if(document.documentElement.scrollWidth>innerWidth) throw Error('Overflow at '+name)
    }
    const step=chapters.at(-1)
    step.frames++
    if(get('maintain').ariaPressed==='true') step.extraction=true
    if(!get('labels').hidden) step.layers=get('labels').childElementCount
    if(get('studio').classList.contains('room')) step.boardroom=true
    if(!get('optics').hidden) light.add(get('lux').valueAsNumber)
    spacing.add(get('spread').valueAsNumber)
    now=await new Promise(requestAnimationFrame)
    frames++
    if(now-start>45000) throw Error('Auto Tour did not return to the opening view')
  }
  const fps=(count,ms)=>+(1000*count/ms).toFixed(1)
  return {
    fps:fps(frames,now-start),seconds:+((now-start)/1000).toFixed(2),
    chapters:chapters.map(({start,frames,...step},i)=>({
      ...step,fps:fps(frames,(i+1<chapters.length?chapters[i+1].start:now)-start)
    })),
    spacingSteps:spacing.size,maxSpread:Math.max(...spacing),
    luxRange:[Math.min(...light),Math.max(...light)],luxSteps:light.size,
    reset:[get('spread').value,get('lux').value,document.querySelector('[data-ag][aria-pressed=true]').dataset.ag]
  }
}

export async function checkExperience(page,base,shot) {
  const viewport=page.viewportSize()
  const {width,height}=viewport
  const click=sel=>page.locator(sel).click({timeout:4000})
  const load=async(query,lang)=>{
    await page.goto(base+query)
    await page.waitForFunction(()=>document.querySelector('#scene').width===innerWidth)
    await page.evaluate(()=>document.fonts.ready)
    return checkLanguage(page,lang)
  }
  const initial=await load('','en')
  assert.equal(await page.locator('.lab').getAttribute('href'),'../')
  const quote=page.locator('.quote')
  assert.equal(await quote.getAttribute('href'),'https://www.chipshow.com/contact/?studio_cfg=c-max-a-cob_pair')
  assert.equal(await quote.getAttribute('target'),'_blank')
  assert.equal(await quote.getAttribute('rel'),'noopener')
  const explicit=await load('?lang=en','en')
  await click('[data-menu=views]')
  await click('[data-view=cut]')
  await shot(width+'-layers',1500)
  await click('[data-lang=zh]')
  await checkLanguage(page,'zh')
  assert.equal(await page.locator('#spread').inputValue(),'100')
  assert.equal(await page.locator('#labels span').last().innerText(),'镁合金背壳')
  await shot(width+'-layers-cn')
  await click('[data-lang=en]')
  await checkLanguage(page,'en')
  assert.equal(await page.locator('#labels span').last().innerText(),'Magnesium chassis')
  await click('#pack')
  for(const id of ['views','content','light','env']) {
    await click('[data-menu='+id+']')
    await checkLanguage(page,'en')
    await click('[data-lang=zh]')
    assert.match(await page.locator('#'+id).innerText(),/[\u4e00-\u9fff]/)
    await click('[data-lang=en]')
    await checkLanguage(page,'en')
    await page.keyboard.press('Escape')
  }
  await load('?lang=zh','zh')
  await shot(width+'-cn',500)
  await click('#tour')
  assert.equal(await page.locator('#tour').innerText(),'停止演示')
  await click('[data-lang=en]')
  assert.equal(await page.locator('#tour').innerText(),'Stop Tour')
  await checkLanguage(page,'en')
  await page.mouse.move(width/2,height/2)
  await page.mouse.down()
  await page.mouse.move(width/2+60,height/2+20,{steps:6})
  await page.mouse.up()
  assert.equal(await page.locator('#tour').getAttribute('aria-pressed'),'false')
  await page.waitForTimeout(3800)
  assert.equal(await page.locator('[data-mode=pair]').getAttribute('aria-pressed'),'true')
  await click('#tour')
  const tour=await page.evaluate(observeTour)
  console.log(width,'Auto Tour',tour.fps,'FPS',tour.chapters.map(c=>c.fps))
  assert.deepEqual(tour.chapters.map(c=>c.mode),['pair','single','single','wall','wall','pair'])
  assert(tour.chapters[1].extraction)
  assert.equal(tour.chapters[2].layers,5)
  assert(tour.chapters[3].boardroom)
  assert(tour.spacingSteps>50 && tour.maxSpread===100)
  assert.deepEqual(tour.luxRange,[50,500])
  assert(tour.luxSteps>50)
  assert.deepEqual(tour.reset,['0','220','0'])
  assert(tour.chapters.every(c=>c.fps>=45),'Tour chapter below 45 FPS')
  await checkLanguage(page,'en')
  return {viewport,initial,explicit,langZh:true,toggle:true,dragInterrupted:true,tour}
}
