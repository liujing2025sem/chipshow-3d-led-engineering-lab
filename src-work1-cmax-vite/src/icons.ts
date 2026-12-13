const drawings:Record<string,string>={
  play:'<path d="M7 4.8a1 1 0 0 1 1.53-.85l11.4 7.2a1 1 0 0 1 0 1.7l-11.4 7.2A1 1 0 0 1 7 19.2z" fill="currentColor" stroke="none"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
  left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  external:'<path d="M5 19 19 5M6 5h13v13"/>',
  pair:'<path d="M13 5 3 3v15l10 2zM16 6l5-1v14l-5 1"/>',
  cabinet:'<path d="M4 4h14l3 2v14H6l-3-2V4Z M3 4l3 2h15M6 6v14"/>',
  wall:'<rect x="2" y="4" width="20" height="16" rx="1.5"/><path d="M7 4v16m5-16v16m5-16v16M2 9.33h20M2 14.66h20"/>',
  studio:'<path d="M5 3h14v10c0 4 1 5 3 6v1H2v-1c2-1 3-2 3-6zM5 14h14"/><path d="M9 3v3m6-3v3"/>',
  room:'<path d="M2 20h20M4 20V5h16v15M8 5v8m8-8v8M4 13h16M9 20v-4h6v4"/>',
  expand:'<path d="M8 4H4v4m12-4h4v4m0 8v4h-4M8 20H4v-4"/>',
  compact:'<path d="M8 4v4H4m12-4v4h4M8 20v-4H4m12 4v-4h4"/>',
  down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  reset:'<path d="M3.5 4v5h5m-5 0A8.5 8.5 0 1 1 4 16"/>',
  orbit:'<ellipse cx="12" cy="12" rx="5.8" ry="9"/><path d="m10 15 2 2-2 2m1-2c-6 0-10-2-10-4.7 0-1.8 2-3.2 5-4M18 8c7 2 6.5 7-2 8.5"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm-9 5 9 5 9-5m-9 5v10"/>',
  lift:'<path d="M14 5V3H3v15h3M14 9l-6 2v10l10-3V8Z M20 3v3m-1.5-1.5h3"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  light:'<circle cx="12" cy="12" r="5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M12 7v10"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  front:'<rect x="3" y="5" width="18" height="14" rx="1"/>',
  hex:'<path d="M7 3h10l5 9-5 9H7l-5-9Z M10 8h4l2 4-2 4h-4l-2-4Z"/>',
  side:'<rect x="9" y="3" width="6" height="18" rx="1"/>',
  top:'<rect x="3" y="9" width="18" height="6" rx="1"/>'
}
export function icon(name:string) {
  if(!Object.hasOwn(drawings,name)) throw Error('Unknown icon '+name)
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">'+drawings[name]+'</svg>'
}
export function addIcons() {
  document.querySelectorAll<HTMLElement>('[data-icon]').forEach(el=>{
    el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon!))
  })
}
