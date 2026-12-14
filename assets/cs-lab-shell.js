/* Load after cs-lab-engine.js. SSR contract:
   #csToolData = { defaults, ui, rfpTemplate? }. Form names are input paths
   (e.g. camera.fps), data-cs values are result paths (e.g. plan.profiles.1.primaryPorts).
   Use sku="auto" and an empty camera.denominator for 180°. Use data-digits/data-unit
   for formatting, data-true/data-false for verdicts, and tr[data-sku] for comparison rows.
   Localize ui.{invalid,invalidConfig,copied,copyManual,unknown,yes,no}. Supply RFP
   placeholders as {name}, {grid}, {plan.totalPx}, etc. Bind only leaf text. */
'use strict';

(() => {
  const E = globalThis.CSLabEngine;
  const { locale, tool } = document.body?.dataset || {};

  async function register() {
    const mc = document.modelContext ?? navigator.modelContext;
    if (!mc || typeof mc.registerTool !== 'function' || window.__csWebMcpBound) return;
    window.__csWebMcpBound = true;
    for (const spec of E.WEBMCP_TOOLS) {
      await mc.registerTool({
        ...spec,
        execute: async input => E.executeWebMcp(spec.name, input, locale)
      });
    }
  }
  void register();

  if (!tool) return;
  const byId = id => document.getElementById(id);
  const data = JSON.parse(byId('csToolData').textContent);
  const ui = { ...data.shared_ui, ...data.ui_labels, ...data.ui };
  const form = byId('csInputs');
  const drawer = byId('csQuoteDrawer');
  const trigger = byId('csQuick');
  const rfp = byId('csRfp');
  const controls = [...form.elements].filter(field => field.name && ['INPUT','SELECT','TEXTAREA'].includes(field.tagName));
  const bindings = [...document.querySelectorAll('[data-cs]')];
  const figures = [...document.querySelectorAll('#csFigure > svg, svg[data-cs-svg], #csSheet svg[viewBox^="0 0 8"]')];
  const planner = tool === 'signage';
  const massField = path => locale === 'en' && ['job.mass','job.kg500','job.kg1000'].includes(path);
  const [calculate, draw] = {
    outdoor: [E.runOutdoor, E.renderOutdoorSvg],
    ports: [E.runPorts, E.renderPortsSvg],
    pitch: [E.runPitch, E.renderPitchSvg],
    signage: [E.runSignageRental, E.renderSignageRentalSvg]
  }[tool];
  const messages = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const format = (value, digits) => digits === undefined ? messages.format(value)
    : value.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const pathValue = (record, path) => path.split('.').reduce((item, key) => item == null ? null : item[key], record);
  const empty = planner ? '‒' : '—';
  const direction = value => locale === 'ar' ? '\u2066' + value + '\u2069' : value;

  function defaults(input) {
    const base = {
      outdoor: () => E.outdoorDefaults(locale, input.sku),
      pitch: () => E.pitchDefaults(locale, input.scene),
      ports: () => E.portsDefaults(locale),
      signage: () => E.signageRentalDefaults(locale, input.job.mode, input.job.sku)
    }[tool]();
    return { ...base, ...input };
  }

  const { defaults: seed = { locale } } = data;
  const initial = defaults(seed);
  if (initial.locale !== locale) throw new RangeError('SSR locale mismatch');
  let current = initial;

  // Flat control names are unambiguous within each workbench.
  const groups = new Set(['job', 'opening', 'layout', 'view', 'ratings', 'camera', 'supply', 'wind', 'night', 'sun', 'rcd', 'schedule']);
  const fieldPaths = new Map();
  for (const [name, group] of Object.entries(initial)) {
    if (groups.has(name)) {
      for (const key of Object.keys(group)) fieldPaths.set(key, name + '.' + key);
    }
  }
  const pathFor = field => field.dataset.field || fieldPaths.get(field.name) || field.name;
  const decimals = new Set(['width', 'height', 'near', 'far']);
  const words = new Set(['mode', 'mount', 'service', 'support', 'sku', 'locale', 'scene', 'unit', 'target']);

  function fill(input, scope = form) {
    for (const field of controls) {
      const path = pathFor(field);
      if (field.matches(':disabled') || (scope !== form && !scope.contains(field))) continue;
      const stored = pathValue(input, path);
      const value = massField(path) && stored !== null ? stored / .45359237 : stored;
      const raw = path === 'sku' && value === undefined ? 'auto' : String(value ?? '');
      if (field.type === 'radio') field.checked = field.value === raw;
      else field.value = raw;
    }
  }

  function readForm() {
    const input = structuredClone(current);
    const names = new Set();
    for (const field of controls) {
      if (field.matches(':disabled') || (field.type === 'radio' && !field.checked)) continue;
      const path = pathFor(field);
      if (names.has(path)) throw new TypeError('Duplicate field ' + path);
      names.add(path);
      const [parent, child] = path.split('.');
      const key = child || parent;
      const raw = field.value;
      if (key === 'sku' && (raw === 'auto' || raw === '')) {
        delete input.sku;
        continue;
      }
      const value = decimals.has(key) || words.has(key) ? raw : raw === '' ? null : Number(raw);
      const group = groups.has(parent) ? (input[parent] ||= {}) : input;
      group[key] = massField(path) && value !== null ? value * .45359237 : value;
    }
    return input;
  }

  // Only accept a single UTF-8 Base64URL input object. Check property tokens
  // before consuming the parsed result, since JSON.parse coalesces duplicate names.
  function decodeConfig(values) {
    const [encoded] = values;
    if (values.length !== 1 || !/^[A-Za-z0-9_-]+$/.test(encoded)) throw new TypeError('Invalid cfg');
    const bytes = Uint8Array.from(atob(encoded.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
    const source = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const input = JSON.parse(source);
    const stack = [];
    for (const [token, string, colon] of source.matchAll(/("(?:[^"\\]|\\.)*")(\s*:)?|[{}]/g)) {
      if (token === '{') stack.push(new Set());
      if (token === '}') stack.pop();
      if (!colon) continue;
      const name = JSON.parse(string);
      const fields = stack.at(-1);
      if (fields.has(name)) throw new TypeError('Duplicate cfg key ' + name);
      fields.add(name);
    }
    return input;
  }

  function quoteFor(result) {
    const { sku, fit } = result;
    const input = { locale, sku };
    if (sku === null) {
      const subject = encodeURIComponent(document.querySelector('h1').textContent + ' · ' + locale);
      return { mode: 'review', reason: 'BOM', url: 'mailto:manager@chipshow.com?subject=' + subject };
    }
    if (fit && fit.count && fit.cols <= 2000 && fit.rows <= 2000) input.grid = { cols: fit.cols, rows: fit.rows };
    if (tool === 'outdoor') input.supply = result.supply;
    return E.buildQuote(input);
  }

  function readouts(result, quote) {
    const { sku, fit, plan } = result;
    const ports = plan && plan.profiles.map(p => p.primaryPorts);
    const name = sku ? E.catalog[sku].name : empty;
    const grid = fit && [fit.cols, fit.rows].join(' × ') + ' = ' + format(fit.count);
    const active = fit && [fit.widthMm, fit.heightMm].map(n => format(n)).join(' × ');
    const native = plan && [plan.nativeW, plan.nativeH].map(n => format(n)).join(' × ');
    return {
      ...fit, ...plan, ...result.sun, ...result.power, ...result.operating, ...result.wind, ...result,
      input: current, skuKey: sku, sku: name, name, grid, active, native, resolution: native,
      gapW: fit && fit.gapWUm / 1000, gapH: fit && fit.gapHUm / 1000,
      conservative: ports && ports[0], mx: ports && ports[1], cx: ports && ports[2],
      ports: ports && ports.join(' / '), quote, padding: result.surplusPx && E.padding(result.surplusPx),
      blend: result.blendM, bdm: result.bdmMm, snellen: result.snellenMm,
      shutter: result.exposureS && '1/' + Math.round(1 / result.exposureS)
    };
  }

  const ratingPaths = new Set(['power.peakW','power.averageW','weight','column','details.generatorKva',
    'facePeak','faceAverage','faceWeight']);
  function display(values, path, options = {}) {
    const value = pathValue(values, path);
    if (value == null) return options.unknown || (planner && !ratingPaths.has(path) ? empty : ui.unknown || empty);
    if (value === true) return options.true || ui.yes || ui.pass || format(1);
    if (value === false) return options.false || ui.no || ui.fail || format(0);
    if (typeof value === 'number') return format(value, options.digits);
    if (Array.isArray(value)) return value.map(n => format(n)).join(' × ');
    return String(value);
  }

  // Preserve the root SVG, its reserved aspect ratio and caption. Replace a
  // subtree only when its topology changes (e.g. the twelve glass louvers).
  function syncSvg(node, next) {
    for (const { name, value } of next.attributes) node.setAttribute(name, value);
    if (!next.children.length) {
      node.textContent = next.textContent;
      return;
    }
    const changed = node.children.length !== next.children.length ||
      [...next.children].some((child, i) => child.localName !== node.children[i].localName);
    if (changed) node.replaceChildren(...next.childNodes);
    else [...next.children].forEach((child, i) => syncSvg(node.children[i], child));
  }

  function publish(result) {
    const quote = planner ? result.quote : quoteFor(result);
    const values = readouts(result, quote);
    if (planner) {
      const { job } = current;
      const sign = job.mode === 'signage';
      const units = E.signageMeasurements(result);
      const spec = E.verified[job.sku];
      const metre = !sign && E.catalog[job.sku].wMm === 1000;
      const entered = [result.power.peakW, result.power.averageW, result.power.weightKg].some(n => n !== null);
      let source = entered ? ui.user_entered : ui.pending;
      if (spec) {
        source = job.sku === 'p10' ? ui.signed_data : ui.verified_data;
        if (spec.maxW === null && result.power.peakW !== null) source += ' · ' + ui.max_w + ' · ' + ui.user_entered;
      }
      Object.assign(values, units, {
        active: [units.activeW, units.activeH].map(n => format(n)).join(' × '),
        grid: result.totalCabinets ? values.grid : ui.no_fit,
        source, report: metre ? 'carbon' : job.mode,
        modeLabel: ui[job.mode + '_label'],
        ...sign ? { mount: ui[job.mount], service: ui[job.service + '_service'] }
          : { support: job.support === 'flown' ? ui.flown_truss : ui.ground_stack }
      });
      byId('csSource').textContent = values.source;
      byId('csFace').hidden = job.faces !== 2;
      byId('csModeName').textContent = values.modeLabel;
      const light = byId('csBrightness');
      light.hidden = !Object.hasOwn(ui, job.sku + '_brightness');
      if (!light.hidden) light.textContent = direction(ui[job.sku + '_brightness']);
      for (const row of document.querySelectorAll('[data-job]')) {
        row.hidden = row.dataset.job !== job.mode || (metre && row.hasAttribute('data-half-grid'));
      }
    }
    const comparisons = new Map();
    for (const node of bindings) {
      const row = node.closest('tr[data-sku]');
      const sku = row && row.dataset.sku;
      if (sku && !comparisons.has(sku)) {
        const layout = tool === 'outdoor' ? current.opening : current.layout;
        const wall = tool === 'pitch' ? E.runPitch({ ...current, sku }) : E.runPorts({ locale, sku, layout });
        comparisons.set(sku, readouts(wall, quote));
      }
      const record = sku ? comparisons.get(sku) : values;
      const text = display(record, node.dataset.cs, node.dataset);
      const suffix = node.dataset.unit && pathValue(record, node.dataset.cs) != null ? ' ' + node.dataset.unit : '';
      const leaf = node.querySelector(':scope > bdi[dir="ltr"]') || node;
      const value = text + suffix;
      if (locale === 'ar' && !leaf.closest('bdi[dir="ltr"]') && /[0-9٠-٩]/.test(value)) {
        const isolate = document.createElement('bdi');
        isolate.dir = 'ltr';
        isolate.textContent = value;
        leaf.replaceChildren(isolate);
      } else leaf.textContent = value;
    }
    const svg = planner ? draw(result, current.job.mount) : draw(result);
    for (const figure of figures) {
      const drawing = figure.hasAttribute('data-paper') ? svg.replaceAll('cs-', 'cs-paper-') : svg;
      const next = new DOMParser().parseFromString(drawing, 'image/svg+xml').documentElement;
      syncSvg(figure, next);
    }
    const template = planner ? data.rfpTemplate[values.report] : data.rfpTemplate;
    const summary = template
      ? template.replace(/\{([\w.]+)\}/g, (_, key) => direction(display(values, key)))
      : [document.querySelector('h1').textContent, byId('csReport').innerText,
        ...[...document.querySelectorAll('#csTables')].filter(t => !byId('csReport').contains(t)).map(t => t.innerText)].join('\n\n');
    inquiryLinks(summary, quote.url);
    for (const link of document.querySelectorAll('#csQuote, #csContact')) {
      link.dataset.mode = quote.mode;
      for (const label of link.querySelectorAll('[data-mode]')) label.hidden = label.dataset.mode !== quote.mode;
    }
    const family = {
      cob: 'c-max-a-cob', c153: 'c-max-a-cob', c186: 'c-max-a-cob', c093: 'c-max-a-cob',
      shine: 'c-shine-plus', s297: 'c-shine-plus', s391: 'c-shine-plus',
      p4: 'c-slim-960-outdoor', p667: 'c-slim-960-outdoor', p8: 'c-slim-960-outdoor', p10: 'c-slim-960-outdoor',
      fit: 'c-fit-easy-c-trans', trans: 'c-fit-easy-c-trans'
    }[result.sku];
    const inspect = byId('cs3D');
    inspect.hidden = !family;
    if (family) inspect.href = '/3d-lab/' + family + '/';
    else inspect.removeAttribute('href');
    for (const sheet of document.querySelectorAll('#csSheet [data-cs-rfp], #csSheet pre')) sheet.textContent = summary;
    for (const warning of document.querySelectorAll('#csSupplyWarning')) {
      warning.hidden = !(result.power && result.power.blocked);
    }
    byId('csError').hidden = true;
    for (const live of document.querySelectorAll('#csLive')) {
      live.textContent = [values.modeLabel, values.name, values.grid, values.ports].filter(Boolean).map(direction).join(' · ');
    }
    for (const button of document.querySelectorAll('#csCopy,#csSpecCopy,#csPrint')) button.disabled = false;
  }

  function inquiryLinks(summary, url) {
    rfp.value = summary;
    const body = encodeURIComponent(summary);
    const subject = encodeURIComponent(document.querySelector('h1').textContent);
    for (const mail of document.querySelectorAll('#csMail')) mail.href = 'mailto:manager@chipshow.com?subject=' + subject + '&body=' + body;
    for (const chat of document.querySelectorAll('#csChat')) chat.href = 'https://wa.me/8618148555033?text=' + body;
    byId('csContact').href = byId('csQuote').href = url;
  }

  function showError(message) {
    const alert = byId('csError');
    alert.textContent = message;
    alert.hidden = false;
    rfp.value = message;
    for (const link of document.querySelectorAll('#csQuote,#csContact,#csMail,#csChat')) link.removeAttribute('href');
    for (const button of document.querySelectorAll('#csCopy,#csSpecCopy,#csPrint')) button.disabled = true;
  }

  // Limit recovery to user-supplied inputs. Rendering and template failures surface normally.
  function update(cfg) {
    const invalid = form.querySelector('input:invalid, select:invalid, textarea:invalid');
    if (!cfg && invalid) return showError(invalid.validationMessage);
    let result;
    let input;
    try {
      input = cfg ? decodeConfig(cfg) : readForm();
      if (input.locale !== locale) throw new RangeError('Page locale mismatch');
      result = calculate(input);
    } catch (error) {
      if (!['SyntaxError', 'TypeError', 'RangeError', 'InvalidCharacterError'].includes(error.name)) throw error;
      const message = cfg ? ui.invalidConfig || ui.invalid : ui.invalid;
      if (!message) throw error;
      showError(message);
      return;
    }
    if (cfg && planner) activate(input.job);
    current = defaults(input);
    // A grid link can open on a dimension-based form. Display its exact active
    // opening so the next edit never mixes the two mutually exclusive layouts.
    if (cfg && tool === 'ports' && 'cols' in input.layout && 'width' in initial.layout) {
      const { widthMm, heightMm } = result.fit;
      current.layout = { width: String(widthMm / 1000), height: String(heightMm / 1000), unit: 'm' };
    }
    if (cfg) fill(current);
    publish(result);
    return result;
  }

  function applyPreset(changes) {
    current = { ...current, ...changes };
    fill(current);
  }

  function changePreset(field) {
    const path = pathFor(field);
    if (path === 'scene') {
      const { view, k } = E.pitchDefaults(locale, field.value);
      applyPreset({ view, k, scene: field.value });
    }
    if (path === 'sku' && tool === 'outdoor') {
      const { ratings } = E.outdoorDefaults(locale, field.value);
      applyPreset({ sku: field.value, ratings });
    }
    if (path === 'job.sku') {
      const { job } = E.signageRentalDefaults(locale, current.job.mode, field.value);
      activate(job);
    }
    if (planner && path === 'supply.siteV') {
      form.elements.namedItem('branchV').value = '';
    }
    if (path === 'supply.siteV' && Number(field.value) >= 380) {
      form.elements.namedItem('supply.phases').value = '3';
    }
    if (path.endsWith('.unit')) {
      const key = path.split('.')[0];
      const group = current[key];
      const unit = field.value;
      const ratio = Number(E.unitUm[group.unit]) / Number(E.unitUm[unit]);
      const values = { ...group, unit };
      for (const dimension of Object.keys(group).filter(name => decimals.has(name))) {
        values[dimension] = (Number(group[dimension]) * ratio).toFixed(9).replace(/\.?0+$/, '');
      }
      applyPreset({ [key]: values });
    }
  }

  function connectDrawer() {
    const native = 'showPopover' in drawer;
    const focus = open => {
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        byId('csDrawerStatus').textContent = '';
        byId('csClose').focus();
      } else trigger.focus();
    };
    if (native) {
      trigger.setAttribute('popovertarget', drawer.id);
      byId('csClose').setAttribute('popovertarget', drawer.id);
      byId('csClose').setAttribute('popovertargetaction', 'hide');
      drawer.addEventListener('toggle', event => focus(event.newState === 'open'));
      return;
    }
    const isOpen = () => drawer.classList.contains('is-open');
    const toggle = open => {
      drawer.classList.toggle('is-open', open);
      focus(open);
    };
    trigger.addEventListener('click', () => toggle(!isOpen()));
    byId('csClose').addEventListener('click', () => toggle(false));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) toggle(false);
    });
    document.addEventListener('click', event => {
      if (isOpen() && !drawer.contains(event.target) && !trigger.contains(event.target)) toggle(false);
    });
  }

  async function copySpec(status, event) {
    try {
      await navigator.clipboard.writeText(rfp.value);
    } catch (error) {
      if (!drawer.getClientRects().length) trigger.click();
      requestAnimationFrame(() => {
        rfp.focus();
        rfp.select();
        byId('csDrawerStatus').textContent = ui.copyManual;
      });
      return;
    }
    if (planner && event && event.isTrusted) lead('rfp_spec_copy');
    byId(status).textContent = ui.copied;
    setTimeout(() => { byId(status).textContent = ''; }, 2600);
  }

  globalThis.CSLabShell = { inquiryLinks, copySpec, connectDrawer, locale };
  connectDrawer();
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    changePreset(event.target);
    update();
  });
  form.addEventListener('reset', () => queueMicrotask(() => {
    if (planner) activate(initial.job);
    current = initial;
    fill(initial);
    publish(calculate(initial));
  }));
  for (const reset of document.querySelectorAll('#csReset:not([type="reset"])')) {
    reset.addEventListener('click', () => form.reset());
  }
  byId('csCopy').addEventListener('click', event => copySpec('csToast', event));
  byId('csSpecCopy').addEventListener('click', event => copySpec('csDrawerStatus', event));
  byId('csPrint').addEventListener('click', event => {
    const sheet = byId('csSheet');
    if (sheet && !sheet.querySelector('[data-cs-rfp], pre, [data-cs]')) {
      const spec = document.createElement('pre');
      sheet.append(spec);
    }
    for (const spec of document.querySelectorAll('#csSheet pre, #csSheet [data-cs-rfp]')) spec.textContent = rfp.value;
    window.print();
    if (planner && event.isTrusted) lead('submittal_print');
  });
  const tabs = [...document.querySelectorAll('.cs-intro .cs-tabs [role="tab"]')];
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      for (const item of tabs) {
        const selected = tab === item;
        item.tabIndex = selected ? 0 : -1;
        item.setAttribute('aria-selected', String(selected));
        byId(item.getAttribute('aria-controls')).hidden = !selected;
      }
    });
    tab.addEventListener('keydown', event => {
      const delta = locale === 'ar' ? -1 : 1;
      const next = { ArrowRight: index + delta, ArrowLeft: index - delta, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(next, event.key)) return;
      event.preventDefault();
      const selected = tabs[(next[event.key] + tabs.length) % tabs.length];
      selected.focus();
      selected.click();
    });
  }
  const modeTabs = [...document.querySelectorAll('#csInputs [role="tab"]')];
  const searchable = planner && 'onbeforematch' in document.documentElement;
  const vertical = () => 'outdoor_' + current.job.mode;

  function activate(job) {
    const switched = current.job.mode !== job.mode;
    current = { ...current, job };
    if (switched) window.ChipshowUJ?.setVertical?.(vertical());
    for (const tab of modeTabs) {
      const panel = byId(tab.getAttribute('aria-controls'));
      const selected = tab.id === 'tab-' + job.mode;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      panel.firstElementChild.disabled = !selected;
      if (selected || !searchable) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', 'until-found');
    }
    const active = byId('panel-' + job.mode);
    const pitch = active.querySelector('[name="job.pitchUm"]');
    pitch.replaceChildren(...E.variants[job.sku][2].map(n => new Option(String(n / 1000), String(n))));
    const spec = E.verified[job.sku];
    const sign = job.mode === 'signage';
    const group = byId(sign ? 'csRatings' : 'csTall');
    group.hidden = group.disabled = sign ? Boolean(spec && spec.maxW !== null) : job.sku === 'carc';
    for (const field of group.querySelectorAll('[name="job.average"],[name="job.mass"],[name="job.avg1000"],[name="job.kg1000"]')) {
      field.disabled = field.parentElement.hidden = Boolean(spec);
    }
    if (!sign) {
      const square = byId('csSquare');
      const metre = E.catalog[job.sku].wMm === 1000;
      square.hidden = square.disabled = metre;
      const label = (metre ? ui.count_metre : ui.count_1000).replace(/\d+×1000 mm/, direction);
      group.querySelector('legend').textContent = label;
      document.querySelector('[data-cs="details.n1000"]').closest('div').querySelector('dt').textContent = label;
    }
    fill(current, active);
  }

  function track(event, fields) {
    const payload = {
      intent_vertical: vertical(), locale, sku: current.job.sku,
      cs_page_group: '3d_lab_v4_2', ...fields
    };
    window.ChipshowUJ?.track?.(event, { ...payload });
    (window.dataLayer ||= []).push({ event, ...payload });
    window.gtag ||= function () { window.dataLayer.push(arguments); };
    window.gtag('event', event, { ...payload, send_to: 'G-YZ5E1R6JLC' });
  }

  function lead(action) {
    // v1.2 owns beforeprint and delegated link clicks and has no generic track method.
    if (window.__csUjV1Bound && window.ChipshowUJ.ver === 'cs-uj-v1.2' && !window.ChipshowUJ.track) {
      if (action === 'rfp_spec_copy') window.ChipshowUJ.trackIntent(action);
      return;
    }
    const micro = ['rfp_spec_copy','submittal_print'].includes(action);
    track('cs_uj_lead_signal', { lead_stage: micro ? 'micro_intent' : action, micro_intent: action });
  }

  function journey(result, path) {
    const { details } = result;
    const night = ['job.limitNits','job.nightNits'].includes(path);
    const generator = ['job.max500','job.max1000'].includes(path);
    if ((night && details.pass === null) || (generator && details.generatorKva === null)) return;
    const micro_intent = details.mode === 'signage'
      ? night ? 'curfew_dimming_check' : 'sign_opening_fit'
      : generator ? 'generator_kva_sizing' : 'rental_rigging_ballast';
    track('cs_uj_journey_step', { micro_intent });
  }

  function switchJob(tab, event) {
    const mode = tab.id.slice(4);
    if (mode === current.job.mode) return;
    activate(E.signageRentalDefaults(locale, mode).job);
    const result = update();
    if (result && event.isTrusted && event.type !== 'beforematch') {
      journey(result, 'mode');
    }
  }

  if (planner) {
    byId('csJump').hidden = searchable;
    for (const [index, tab] of modeTabs.entries()) {
      const panel = byId(tab.getAttribute('aria-controls'));
      panel.addEventListener('beforematch', event => switchJob(tab, event));
      tab.addEventListener('click', event => switchJob(tab, event));
      tab.addEventListener('keydown', event => {
        const delta = locale === 'ar' ? -1 : 1;
        const next = { ArrowRight: index + delta, ArrowLeft: index - delta, Home: 0, End: 1, Enter: index, ' ': index };
        if (!Object.hasOwn(next, event.key)) return;
        event.preventDefault();
        const target = modeTabs[(next[event.key] + 2) % 2];
        target.focus();
        switchJob(target, event);
      });
      byId('csJump').querySelector('[href="#' + panel.id + '"]').addEventListener('click', event => switchJob(tab, event));
    }
    activate(initial.job);
    form.addEventListener('change', event => {
      const result = update();
      if (event.isTrusted && result) journey(result, pathFor(event.target));
    });
    for (const id of ['csQuote','csContact','csMail','csChat']) {
      const link = byId(id);
      link.addEventListener('click', event => {
        if (!event.isTrusted || !link.hasAttribute('href')) return;
        lead(id === 'csChat' ? 'whatsapp_click' : link.protocol === 'mailto:' ? 'email_click' : 'studio_cfg_cta_click');
      });
    }
  }

  const cfg = new URLSearchParams(window.location.search).getAll('cfg');
  if (cfg.length) update(cfg);
})();
