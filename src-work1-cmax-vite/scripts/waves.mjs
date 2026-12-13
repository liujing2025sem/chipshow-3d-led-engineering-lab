import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'

// Bake the 4K base separately. Runtime UV displacement and highlights animate it.
function lightWaves() {
  const tau=Math.PI*2
  const canvas=document.createElement('canvas')
  canvas.width=3840
  canvas.height=2160
  const c=canvas.getContext('2d')
  c.scale(3,3)
  const gradient=c.createLinearGradient(80,670,1000,0)
  gradient.addColorStop(0,'#0129a0')
  gradient.addColorStop(.48,'#090933')
  gradient.addColorStop(1,'#360e74')
  c.fillStyle=gradient
  c.fillRect(0,0,1280,720)
  const glow=(x,y,r,color)=>{
    const g=c.createRadialGradient(x,y,1,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,color+'00')
    c.fillStyle=g
    c.fillRect(x-r,y-r,r*2,r*2)
  }
  glow(30,300,590,'#025dee')
  glow(1100,230,480,'#be27ce')
  glow(760,625,520,'#2335fe')

  const silk=(curves,ramp,rate,phase)=>{
    const grad=c.createLinearGradient(0,0,1280,0)
    for(const [t,color] of ramp) grad.addColorStop(t,color)
    c.strokeStyle=grad
    for(let i=0;i<=rate;i++) {
      const t=i/rate, s=1-t
      const p=curves[0].map((v,j)=>v*s*s+2*t*s*curves[1][j]+t*t*curves[2][j])
      c.beginPath()
      c.moveTo(-40,p[0])
      for(let j=1;j<p.length;j+=6)
        c.bezierCurveTo(p[j],p[j+1],p[j+2],p[j+3],p[j+4],p[j+5])
      const brightness=.54+.21*Math.cos(3.2*t*tau+phase)+.2*Math.cos(6*t+phase)
      const line=.5+.5*Math.sin(i*2.3999)
      c.globalCompositeOperation='source-over'
      c.lineWidth=2.2
      c.globalAlpha=Math.min(1,.18+brightness*.62)
      c.stroke()
      c.globalCompositeOperation='screen'
      c.lineWidth=.22+.55*line
      c.globalAlpha=Math.min(1,(.18+.68*line)*(.23+brightness)+.45*Math.exp(-t*90))
      c.stroke()
      if(i===0 || i%36===1) {
        c.save()
        c.lineWidth=i===0?1.25:.58
        c.globalAlpha=i===0?.57:.28
        c.strokeStyle='#b4daff'
        c.stroke()
        c.restore()
      }
      c.globalCompositeOperation='multiply'
      c.globalAlpha=.2+.36*(1-line)
      c.lineWidth=.35
      c.stroke()
    }
    c.globalAlpha=1
    c.globalCompositeOperation='source-over'
  }
  silk([
    [205,407,-115,589,515,978,175,1130,42,1195,-50,1340,-125],
    [118,353,90,630,553,950,231,1100,100,1260,90,1340,40],
    [360,400,621,653,634,999,348,1140,220,1200,160,1340,160]
  ],[[0,'#020f4d'],[.18,'#0835a2'],[.35,'#122687'],[.57,'#6750f6'],[.74,'#ea56ce'],[.91,'#ff907a'],[1,'#fff2a8']],202,2.6)
  silk([
    [140,423,164,423,573,863,402,1111,307,1177,59,1340,0],
    [203,364,-160,503,907,932,467,1116,287,1190,172,1340,112],
    [570,396,143,662,755,1060,454,1166,366,1222,233,1340,174]
  ],[[0,'#03deff'],[.15,'#029ffa'],[.34,'#0551ed'],[.54,'#3813ab'],[.7,'#4d1399'],[.9,'#fd338d'],[1,'#ff9864']],270,1)
  silk([
    [382,212,121,480,795,875,445,1101,244,1095,83,1340,-16],
    [471,415,260,480,652,908,398,1160,239,1115,160,1340,30],
    [655,211,910,680,653,1067,483,1180,425,1210,338,1340,274]
  ],[[0,'#00ffec'],[.18,'#00d0ff'],[.3,'#13a4ff'],[.49,'#2a38ff'],[.61,'#a456fe'],[.78,'#ff8aa3'],[.89,'#ffd68a'],[1,'#fff5c4']],306,-1.35)
  silk([
    [630,249,646,354,281,630,336,923,398,1043,727,1340,222],
    [782,140,641,323,282,660,391,976,496,1247,641,1340,371],
    [860,100,875,294,520,657,515,998,513,1126,818,1340,554]
  ],[[0,'#04f4db'],[.21,'#00fce1'],[.33,'#0adbff'],[.52,'#0771ff'],[.68,'#1b27df'],[.81,'#521abd'],[1,'#f22489']],200,1.75)
  silk([
    [838,332,950,321,166,809,382,1078,501,1170,761,1340,503],
    [767,205,952,258,268,751,427,1054,524,1076,936,1340,598],
    [884,371,812,356,601,699,639,964,677,1141,922,1340,601]
  ],[[0,'#003d75'],[.25,'#054bbe'],[.42,'#031876'],[.58,'#03115c'],[.77,'#151688'],[1,'#5e1a98']],245,2)
  return canvas.toDataURL('image/webp',.974)
}

if (process.argv.includes('--skip-browser-in-sandbox')) process.exit(0)
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const page=await browser.newPage()
  const data=await page.evaluate(lightWaves)
  if(!data.startsWith('data:image/webp;base64,')) throw Error('Chrome failed to encode the 4K texture')
  await writeFile('src/Lightwaves.webp',Buffer.from(data.split(',')[1],'base64'))
} finally {
  await browser.close()
}
