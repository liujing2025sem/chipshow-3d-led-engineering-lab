const chinese={
  'Breadcrumb':'面包屑导航',
  'Home':'首页',
  '3D Engineering Lab':'3D 工程实验室',
  'Get Project Quote & CAD':'获取项目报价与 CAD',
  'Quote & CAD':'报价与 CAD',
  'Quick project spec & inquiry':'项目参数与询价',
  'Close':'关闭',
  'Region & Electrical Standard':'地区与电气标准',
  'Quote size':'报价拼屏尺寸',
  'Bid specification':'招标参数',
  'Open Pre-Filled Quote Form':'打开预填询价表',
  'Copy Exact Bid Spec':'复制完整招标参数',
  'Email':'电子邮件',
  'C-MAX-A Indoor COB 640×480 mm':'C-MAX-A 室内 COB 640×480 mm',
  'Chipshow':'Chipshow',
  'Bid spec copied':'已复制招标参数',
  'Viewing':'当前预览',
  'Site supply':'现场供电',
  'Documentation requested':'所需文件',
  '-phase':'相',
  'Module removed':'模组已取下',
  'Module seated':'模组已就位',
  'Quote and CAD request':'报价与 CAD 申请',
  'Chipshow C-MAX-A COB 640×480 mm — Interactive 3D Engineering Showcase':'Chipshow C-MAX-A COB 640×480 mm — 三维交互工程展示',
  'C-MAX-A 3D view. Drag to rotate, scroll or pinch to zoom, double-click to reset.':'C-MAX-A 三维展示。拖动旋转，滚轮或双指缩放，双击复位。',
  'Display mode':'展示模式', 'Front & back':'双面展示', Cabinet:'单箱精检', '4×3 wall':'4×3 整墙',
  'Indoor fine-pitch LED':'户内微间距 LED 显示屏',
  Language:'语言', English:'英语', Chinese:'中文',
  Environment:'环境', Studio:'摄影棚', 'Executive boardroom':'高管会议室',
  'Full screen':'全屏', 'Exit full screen':'退出全屏',
  'Camera controls':'相机控制', 'Zoom in':'放大', 'Zoom out':'缩小',
  'Auto-rotate':'自动旋转', 'Stop rotation':'停止旋转', 'Reset view':'视角复位',
  '3D Lab':'3D 实验室', 'Request Quote & CAD':'获取报价与 CAD',
  'Copy Bid Spec & Link':'复制招标参数与链接', 'Bid spec and link copied':'已复制招标参数与链接',
  'Allow clipboard access and try again':'请允许访问剪贴板后重试',
  'COB anti-glare':'COB 防眩光', 'Die-cast magnesium honeycomb chassis':'压铸镁合金蜂窝背壳',
  'Auto Tour':'自动演示', 'Stop Tour':'停止演示',
  'Drag to rotate':'拖动旋转', 'Scroll to zoom':'滚轮缩放', 'Pinch to zoom':'双指缩放',
  'Double-click to reset':'双击复位', 'Double-tap to reset':'双击复位',
  Views:'观察视角', Front:'正面', 'Honeycomb rear':'蜂窝背壳', Side:'侧面', Top:'俯视',
  'Service close-up':'前维护特写', 'Front service':'前维护', Reinstall:'装回模组',
  Layers:'爆炸剖视', 'Exploded view':'爆炸剖视', 'Layer spacing':'分层间距',
  Reassemble:'合拢', 'Expand fully':'完全展开',
  'COB resin':'COB 光学封胶', 'RGB substrate':'RGB 发光基板', 'Driver PCB':'驱动 PCB',
  'Heat spreader':'铝散热背板', 'Magnesium chassis':'镁合金背壳',
  Content:'屏幕内容', 'Screen content':'屏幕内容', 'Light waves':'光波',
  'RGB test grid':'RGB 检测网格', 'Display data':'屏幕参数', 'Screen off':'熄屏',
  WIDTH:'宽度', HEIGHT:'高度', AMBIENT:'环境照度', 'DISPLAY RATIO':'显示比例',
  Optics:'光学对比', 'Glare comparison':'光学对比', 'Ambient light':'环境照度',
  'Anti-glare':'防眩光', Glossy:'亮面', 'Split view':'左右对比',
  'Simulated lighting and reflections':'环境照度与反射为光学模拟',
  'Die-cast magnesium honeycomb':'压铸镁合金蜂窝背壳',
  'Vacuum-assisted front service':'真空吸盘前维护',
  'Five layers, from resin to chassis':'五层拆解 · 从光学封胶到镁合金背壳',
  '4×3 wall in the executive boardroom':'高管会议室 · 4×3 整墙',
  'Glossy vs. anti-glare':'亮面与防眩光对比',
}

export type Label=keyof typeof chinese
export type Language='en'|'zh'
export let language:Language=new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en'
export function t(key:Label) {
  return language==='zh'?chinese[key]:key
}

function label(value:string):Label {
  if(!Object.hasOwn(chinese,value)) throw Error('Missing Chinese translation for '+value)
  return value as Label
}

// Capture the English source once. Icons and live readouts are separate nodes.
const title=label(document.title)
const words=Array.from(document.querySelectorAll<HTMLElement>('[data-i18n]'),
  node=>({node,key:label(node.textContent.trim())}))
const names=Array.from(document.querySelectorAll<HTMLElement>('[aria-label]'),
  node=>({node,key:label(node.getAttribute('aria-label')!)}))
const languages=Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lang]'),
  node=>({node,key:label(node.title)}))

export function localize(next:Language) {
  language=next
  document.documentElement.lang=next==='zh'?'zh-CN':'en'
  document.title=t(title)
  for(const {node,key} of words) node.textContent=t(key)
  for(const {node,key} of names) {
    node.setAttribute('aria-label',t(key))
    if(node instanceof HTMLButtonElement) node.title=t(key)
  }
  for(const {node,key} of languages) {
    node.title=t(key)
    node.setAttribute('aria-pressed',String(node.dataset.lang===next))
  }
}
