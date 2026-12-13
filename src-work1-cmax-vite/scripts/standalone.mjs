import { copyFile, readFile, writeFile } from 'node:fs/promises'
const html = await readFile('dist/index.html', 'utf8')
if (/<script[^>]+src=|<link[^>]+stylesheet|url\(\s*['"]?https?:/.test(html))
  throw Error('External assets remain in the Vite output')
const licenses=await Promise.all(['three','@fontsource-variable/manrope'].map(pkg=>readFile('node_modules/'+pkg+'/LICENSE','utf8')))
const notices=licenses.join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;')
await writeFile('dist/index.html',html.replace('</body>','<pre hidden>'+notices+'</pre></body>'))
await copyFile('dist/index.html', 'Chipshow_CMAX_Lumiere.html')
