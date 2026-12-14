/* Chipshow Studio. Public, flat-wall subset of schema.ts and intentCodec.ts.
   Projection of data/studio-catalog.c0a1c813f42d.json, also usable from file://. */
'use strict';

globalThis.CSLabEngine = (() => {
  const catalogVersion = '2026q2-139c0c21a435';
  const markets = {
    US: { volts: [120, 208, 240, 277], hz: 60, currency: '$', initialV: 240 },
    EU: { volts: [230, 400], hz: 50, currency: '€', initialV: 230 }
  };
  // Catalog order also breaks equal-pitch ties. Unverified identities and rasters stay null.
  const approved = 'approved_for_studio';
  const listed = 'catalog_only';
  const products = {
    cob: ['C-MAX-A COB P1.25', 'd1-fixed-3c8f80a13b57d97c7c28', approved, 'indoor', 1250, 640, 480, 512, 384],
    c153: ['C-MAX-A COB P1.53', 'd1-fixed-038846245972a7fb185c', approved, 'indoor', 1530, 640, 480, null, null],
    c186: ['C-MAX-A COB P1.86', 'd1-fixed-024abb7c743b052ce3ed', approved, 'indoor', 1860, 640, 480, null, null],
    c093: ['C-MAX-A COB P0.93', null, 'UNKNOWN', 'indoor', 930, null, null, null, null],
    shine: ['C-Shine-Plus P2.6', 'd1-rental-ee5d8d61d601f94d59ba', listed, 'rental_indoor', 2600, 500, 500, 192, 192],
    s297: ['C-Shine-Plus P2.97', 'd1-rental-06057dcec725124fe215', listed, 'rental_indoor', 2970, 500, 500, 168, 168],
    s391: ['C-Shine-Plus P3.91', 'd1-rental-2f3b1e5ac37add990160', listed, 'rental_indoor', 3910, 500, 500, 128, 128],
    p4: ['C-Slim 960 P4', 'd1-fixed-5a4f956c5aba2b0566ce', approved, 'outdoor_dooh', 4000, 960, 960, 240, 240],
    p667: ['C-Slim 960 P6.67 Alloy', 'd1-fixed-88e7592d0843ca7dc45a', approved, 'outdoor_dooh', 6670, 960, 960, 144, 144],
    p8: ['C-Slim 960 P8', 'd1-fixed-6c65b40f4b894c7a5ad7', approved, 'outdoor_dooh', 8000, 960, 960, 120, 120],
    p10: ['C-Slim 960 P10', 'd1-fixed-91022381b91b4209828a', approved, 'outdoor_dooh', 10000, 960, 960, 96, 96],
    fit: ['C-Fit-Easy P6.67', 'd1-module-7f860b912da80394f08c', listed, 'outdoor_dooh', 6670, 960, 960, 144, 144],
    trans: ['C-Trans P3.91-7.8', null, 'engineering_review', null, 7800, 1000, 500, null, null]
  };
  const additions = {
    cslim_alloy_dh: ['C-Slim Alloy DH', null, 'engineering_review', 'outdoor_dooh', 4000, 960, 960, null, null],
    cslim_alloypro_dh: ['C-Slim AlloyPro DH', null, 'engineering_review', 'outdoor_dooh', 2970, 1000, 1000, null, null],
    ccarbon391: ['C-Carbon P3.91', null, 'engineering_review', 'rental_outdoor', 3910, 1000, 1000, 256, 256],
    ccarbon892: ['C-Carbon P8.92 Mesh (GOB)', null, 'engineering_review', 'rental_outdoor', 8920, 1000, 1000, 112, 112],
    csmart500: ['C-Smart', null, 'engineering_review', 'outdoor_dooh', 3910, 500, 500, null, null],
    crock: ['C-Rock', null, 'engineering_review', 'rental_outdoor', 3910, 500, 500, null, null],
    carc: ['C-Arc', null, 'engineering_review', 'rental_outdoor', 3910, 500, 500, null, null]
  };
  const variants = {
    // depth in mm, permitted heights in mm, permitted pitches in µm
    p10:       [90, [960], [10000]],
    cslim_alloy_dh: [90, [960], [4000, 4440, 5000, 5710, 6670, 8000, 10000]],
    cslim_alloypro_dh: [null, [1000], [2970, 3910, 4810, 6250, 7810, 10420]],
    p667:      [90, [960], [6670]],
    fit:       [90, [960], [6670]],
    csmart500: [75, [500], [3910, 5950]],
    ccarbon391: [null, [1000], [3910]],
    ccarbon892: [null, [1000], [8920]],
    shine:     [75, [500, 1000], [1953, 2600, 2970, 3910]],
    crock:     [75, [500, 1000], [2600, 2970, 3910]],
    carc:      [75, [500], [2970, 3910]]
  };
  Object.assign(products, additions);
  const catalog = Object.fromEntries(Object.entries(products).map(([key, row]) => {
    const [name, productId, approvalStatus, envDomain, pitchUm, wMm, hMm, pxW, pxH] = row;
    const studio = productId === null ? { lamp: null, controller: null, markets: [] }
      : { lamp: 'std', controller: 'novastar', markets: ['US', 'EU'] };
    return [key, { name, productId, approvalStatus, envDomain, pitchUm, wMm, hMm, pxW, pxH, ...studio }];
  }));
  const matrix = { p4: 240, p667: 144, p8: 120, p10: 96 };
  const p10 = { maximum: 323, average: 106, mass: 29 };
  // Per cabinet. A null peak requires a project-specific input, never a multiple of average watts.
  const verified = {
    p10: { maxW: p10.maximum, avgW: p10.average, kg: p10.mass },
    cslim_alloy_dh: { maxW: 507, avgW: 166, kg: 26.5 },
    cslim_alloypro_dh: { maxW: null, avgW: 180, kg: 25 },
    ccarbon391: { maxW: null, avgW: 195, kg: 20 },
    ccarbon892: { maxW: null, avgW: 150, kg: 12.5 }
  };
  const architectures = {
    slim: { name: 'Chipshow C-Slim 960 IP66', w: 960, h: 960 },
    reference: { name: 'Generic 500 × 500 mm reference', w: 500, h: 500 },
    trans: { name: 'Chipshow C-Trans 12-louver facade', w: 1000, h: 500 }
  };
  const profiles = [
    ['Conservative 1G', 650000, Infinity],
    ['NovaStar MX40 Pro 1G', 659722, 20],
    ['NovaStar CX40 Pro 5G', 2951200, 6]
  ];
  const chassis = 9000000;
  const voidArea = (12 - 1) * 20 * 940;
  const voidPercent = 100 * voidArea / (1000 * 500);

  const legacyXR = { budget: 2592000, outputs: 6 };
  const metric = { width: '6', height: '3', unit: 'm' };
  const bulletin = { width: '48', height: '14', unit: 'ft' };
  const regional = (volts, frequencies, market = null) => ({
    market, volts, frequencies, opening: market === 'US' ? bulletin : metric,
    supply: { siteV: market === 'US' ? 240 : volts[0], phases: 1, hz: frequencies[0] }
  });
  const eu = regional(markets.EU.volts, [50], 'EU');
  const localeProfiles = {
    en: regional(markets.US.volts, [60], 'US'),
    ar: regional([230, 400], [50]),
    de: eu, es: eu, fr: eu,
    ja: regional([100, 200], [50, 60]),
    ko: regional([220], [60]),
    'pt-BR': regional([127, 220], [60]),
    vi: regional([220], [50]),
    'zh-CN': regional([220], [50]),
    'zh-TW': regional([220], [60]),
    nl: eu, it: eu,
    ru: regional([230, 400], [50]),
    tr: regional([230, 400], [50])
  };
  const luxPresets = { direct: 100000, shade: 45000, canopy: 12000 };
  const usWind = { speed: 40, kh: 1, kzt: 1, ke: 1, kd: .85, gust: .85, cf: 1.3 };
  const euWind = { velocity: 25, density: 1.25, intensity: .2, structure: 1, cf: 1.8 };
  const unknownRatings = { maximum: null, average: null, mass: null };
  const scenes = {
    board: { near: '3', far: '8', k: 2, candidates: ['cob'] },
    worship: { near: '8', far: '28', k: 1.5, candidates: ['shine', 's297', 's391'] },
    broadcast: { near: '5', far: '14', k: 2, candidates: ['cob', 'shine', 's297', 's391'] },
    outdoor: { near: '15', far: '60', k: 1.5, candidates: ['p4', 'p667', 'p8', 'p10', 'fit'] },
    glass: { near: '6', far: '25', k: 1.5, candidates: ['trans'] }
  };
  const targets = { '1080p': [1920, 1080], '4K': [3840, 2160] };

  function outdoorDefaults(locale, sku = 'p10') {
    const { opening, supply, market } = localeProfiles[locale];
    const us = { night: { illuminated: .38, ambient: .10 }, wind: usWind };
    const europe = { rcd: { supplies: 1, perSupply: 600, extra: 0, base: 0, testCount: 14 }, wind: euWind };
    return {
      locale, sku, opening, supply, pf: .95,
      sun: { native: 8000, calibration: 15, thermal: 10, lux: luxPresets.direct, reflectance: .04, black: 1, contrast: 5 },
      schedule: { dayH: 10, eveningH: 6, standbyH: 8, dayW: 3200, eveningW: 1200, standbyW: 100 },
      ratings: sku === 'p10' ? p10 : unknownRatings,
      ...(market === null ? {} : { branch: 20, ...(market === 'US' ? us : europe) })
    };
  }

  function portsDefaults(locale) {
    return { locale, sku: 'p4', layout: localeProfiles[locale].opening, mxOutputs: 20 };
  }

  function pitchDefaults(locale, scene = 'board') {
    const { near, far, k } = scenes[scene];
    return { locale, scene, view: { near, far, unit: 'm' }, k, target: '1080p', camera: { fps: 25, denominator: null } };
  }

  const signageSupply = Object.fromEntries(Object.entries(localeProfiles).map(([locale, profile]) => {
    const volts = profile.volts.includes(220) ? [...profile.volts, 380] : profile.volts;
    return [locale, { volts, frequencies: profile.frequencies, branches: volts.filter(v => v <= 240) }];
  }));

  function signageRentalDefaults(locale, mode = 'signage', sku = mode === 'signage' ? 'p10' : 'ccarbon391') {
    const { opening, supply } = localeProfiles[locale];
    const pitchUm = catalog[sku].pitchUm;
    const job = mode === 'signage' ? {
      mode, sku, pitchUm, mount: 'pylon', faces: 1, service: 'rear', ...unknownRatings,
      leakUa: null, nightNits: null, limitNits: null, onFc: null, ambientFc: null
    } : {
      mode, sku, pitchUm, support: 'flown',
      max500: null, avg500: null, kg500: null, leak500Ua: null,
      max1000: null, avg1000: null, kg1000: null, leak1000Ua: null,
      denominator: 60, case500: 6, case1000: 6
    };
    return {
      locale, opening: { ...opening }, job, supply: { ...supply },
      branchV: null, pf: null, breakerA: null, factor: locale === 'en' ? 1.25 : null, baseUa: null
    };
  }

  // The public schemas are also the single source of input constraints for all five executors.
  const WEBMCP_TOOLS = (() => {
    const O=(r,o={})=>({type:"object",properties:{...r,...o},required:Object.keys(r),additionalProperties:false})
    const E=(...values)=>({enum:values}), U=(...oneOf)=>({oneOf}), Z=s=>U(s,{type:"null"})
    const I=(minimum,maximum)=>({type:"integer",minimum,maximum}), F=(minimum,maximum)=>({type:"number",minimum,maximum})
    const N={type:"number"}, B={type:"boolean"}, J={type:"integer"}, T={type:"string",minLength:1}
    const A=(items,n)=>({type:"array",items,minItems:n,maxItems:n})
    const D={type:"string",pattern:"^(?:[0-9]{1,4}(?:[.][0-9]{1,9})?|[.][0-9]{1,9})$"}
    const locale=E("en","ar","de","es","fr","ja","ko","pt-BR","vi","zh-CN","zh-TW","nl","it","ru","tr")
    const slim=["p4","p667","p8","p10"],flat=["cob","c153","c186","shine","s297","s391",...slim,"fit"]
    const sku=E(...flat,"c093","trans"),unit=E("m","ft"),side=I(1,2000)
    const grid=O({cols:side,rows:side}),opening=O({width:D,height:D,unit})
    const supply=O({siteV:E(100,120,127,200,208,220,230,240,277,400),phases:E(1,3),hz:E(50,60)})
    const sun=O({native:F(1,100000),calibration:F(12,20),thermal:F(5,10),lux:F(0,200000),reflectance:F(0,1),black:F(.001,1000),contrast:F(1,100)})
    const factor=F(.01,10),speed=F(0,200)
    const wind=U(O({speed,kh:factor,kzt:factor,ke:factor,kd:factor,gust:factor,cf:factor}),O({velocity:speed,density:F(.01,5),intensity:F(0,2),structure:factor,cf:factor}))
    const rcd=O({supplies:I(1,100),perSupply:I(1,100000),extra:I(0,100000),base:I(0,100000),testCount:I(1,100000)})
    const hours=F(0,24),watts=F(0,1e7)
    const schedule=O({dayH:hours,eveningH:hours,standbyH:hours,dayW:F(1,1e7),eveningW:watts,standbyW:watts})
    const ratings=O({maximum:Z(F(.01,5000)),average:Z(F(0,5000)),mass:Z(F(0,250))})
    const a=O({locale},{sku:E(...slim,"trans"),opening,supply,sun,night:O({illuminated:F(0,1000),ambient:F(0,1000)}),wind,rcd,schedule,ratings,pf:F(.01,1),branch:F(1,1000)})
    const b=O({locale,sku:E(...flat,"trans"),layout:U(opening,grid)},{mxOutputs:I(1,20)})
    const scene=E("board","worship","broadcast","outdoor","glass"),target=E("1080p","4K")
    const camera=O({fps:E(24,25,30,50,60),denominator:Z(I(50,250))})
    const c=O({locale,scene},{sku,view:O({near:D,far:D,unit}),k:E(1.5,2),target,camera})
    const q=O({locale,sku},{grid,supply})
    const fit=O({cols:J,rows:J,count:J,joints:J,widthMm:J,heightMm:J,areaM2:N,gapWUm:J,gapHUm:J,exact:B})
    const port=O({budget:J,outputs:Z(J),perPort:J,primaryPorts:J,pixelOnlyMinimum:J,enoughOutputs:Z(B),withinLimits:Z(B)})
    const plan=O({nativeW:J,nativeH:J,totalPx:J,headroom:J,withinDeviceBudget:B,profiles:A(port,3)})
    const wall={sku,fit,plan:Z(plan),voidPct:N}
    const optical=O({l65:N,l50:N,glare:N,acr:N,required:J,meets:B})
    const power=O({averageW:Z(N),weightKg:Z(N),peakW:Z(N),peakA:Z(N),designA:Z(N),branchV:Z(J),blocked:B,thermal:Z(J),capacity:Z(J),circuits:Z(J)})
    const annual=O({daily:N,annual:N,saved:N,saving:N,costs:A(O({rate:N,cost:N}),3)})
    const ra=O({...wall,supply,sun:optical,night:Z(O({delta:N,pass:B})),wind:Z(O({pressurePa:N,forceKN:N})),rcd:Z(O({totalUa:J,limit:J,pass:B})),power:Z(power),operating:annual})
    const rb=O(wall),scan=O({hz:E(3840,7680),cycles:N,fractional:B})
    const rc=O({scene,sku:Z(sku),nearM:N,farM:N,k:E(1.5,2),pitchLimitMm:N,pitchMm:Z(N),fits:Z(B),blendM:Z(N),practicalM:Z(A(N,2)),snellenMm:N,bdmMm:N,voidPct:Z(N),target,fit:Z(fit),plan:Z(plan),surplusPx:Z(A(J,2)),exposureS:N,refresh:A(scan,2)})
    const rq=U(O({mode:E("quote"),url:{type:"string",pattern:"^https://www[.]chipshow[.]com/contact/[?]studio_cfg=eyJ[A-Za-z0-9_-]+$"}}),O({mode:E("review"),reason:E("BOM","CATALOG_ONLY","MARKET","GRID"),url:{type:"string",pattern:"^mailto:manager@chipshow[.]com[?]subject=[^ ]+$"}}))
    const tool=(name,description,inputSchema,result)=>({name,description,annotations:{readOnlyHint:true},inputSchema,outputSchema:O({content:A(O({type:E("text"),text:T}),1),structuredContent:result})})
    const peak = Z(I(1, 5000)), avg = Z(F(0, 5000)), kg = Z(F(.001, 250))
    const ua = Z(I(0, 1000000)), nit = Z(F(0, 100000)), fc = Z(F(0, 1000))
    const signs = ['p10','cslim_alloy_dh','cslim_alloypro_dh','p667','fit','csmart500']
    const rentals = ['ccarbon391','ccarbon892','shine','crock','carc']
    const pitches = keys => E(...new Set(keys.flatMap(key => variants[key][2])))
    const signJob = O({
      mode: E("signage"), sku: E(...signs),
      pitchUm: pitches(signs), mount: E("pylon","monument","flush_wall"),
      faces: E(1,2), service: E("front","rear"), maximum: peak, average: avg, mass: kg,
      leakUa: ua, nightNits: nit, limitNits: nit, onFc: fc, ambientFc: fc
    })
    const rentalJob = O({
      mode: E("rental"), sku: E(...rentals),
      pitchUm: pitches(rentals), support: E("flown","ground"),
      max500: peak, avg500: avg, kg500: kg, leak500Ua: ua,
      max1000: peak, avg1000: avg, kg1000: kg, leak1000Ua: ua,
      denominator: I(1,10000), case500: E(6,8), case1000: E(6,8)
    })
    const inputSchema = O({
      locale, opening, job: U(signJob,rentalJob),
      supply: O({siteV:E(100,120,127,200,208,220,230,240,277,380,400),phases:E(1,3),hz:E(50,60)}),
      branchV:E(null,100,120,127,200,208,220,230,240), pf:Z(F(.01,1)),
      breakerA:Z(F(1,1000)), factor:Z(F(1,10)), baseUa:ua
    })
    const layout4 = O({cols:J,rows:J,count:J,widthMm:J,heightMm:J,gapWUm:J,gapHUm:J,exact:B})
    const circuit4 = O({capacity:Z(J),circuits:Z(J)})
    const signResult = O({
      mode:E("signage"), faces:E(1,2), rearAisleMm:E(0,750), depthSavedMm:E(0,750),
      savedM2:Z(N), pass:Z(B), dimPct:Z(N), deltaFc:Z(N), glarePass:Z(B), branch:circuit4
    })
    const rentalResult = O({
      mode:E("rental"), support:E("flown","ground"), rows1000:J,rows500:J,n1000:J,n500:J,
      hangingBars:J,columnKg:Z(N),generatorKva:Z(J),refresh:A(scan,2),
      cases500:J,cases1000:J,cases:J,branch500:circuit4,branch1000:circuit4
    })
    const result4 = O({
      locale,sku:E(...signs,...rentals),
      pitchUm:J,fit:layout4,totalCabinets:J,details:U(signResult,rentalResult),
      power:O({peakW:Z(N),averageW:Z(N),weightKg:Z(N),peakA:Z(N),designA:Z(N),
               branchV:Z(J),circuits:Z(J),blocked:B}),
      quote:rq
    })
    const spec4 = tool("chipshow_plan_outdoor_signage_and_rental",
      "Plan outdoor sign fit, curfew, circuits, rental rigging, generator, shutter and packing.",
      inputSchema,result4)
    const tools=[
     tool("chipshow_calculate_outdoor_sunlight_breaker_wind","Estimate contrast, cabinet fit, power, protection, wind and annual energy.",a,ra),
     tool("chipshow_calculate_cabinet_matrix_and_ports","Calculate whole cabinets, intact ports and chassis headroom.",b,rb),
     tool("chipshow_select_pixel_pitch_and_viewing_distance","Compare pitch, legibility, target resolution and camera exposure.",c,rc),
     tool("chipshow_build_prefilled_quote_url","Build a quote link or engineering inquiry without sending it.",q,rq),
     spec4
    ]
    return tools;
  })();

  function range(condition, message) {
    if (!condition) throw new RangeError(message);
  }

  // Input unions are disjoint (null vs number or different required property sets).
  function validate(schema, value, path) {
    if (schema.oneOf) {
      const match = schema.oneOf.find(s => s.type === 'object'
        ? value !== null && s.required.every(key => Object.hasOwn(value, key))
        : (s.type === 'null') === (value === null));
      if (!match) throw new TypeError(path + ' requires one complete input group');
      return validate(match, value, path);
    }
    if (schema.enum) return range(schema.enum.includes(value), path + ' must be one of ' + schema.enum.join(', '));
    if (schema.type === 'null') return;
    if (schema.type === 'string') {
      if (typeof value !== 'string' || !new RegExp(schema.pattern).test(value)) throw new TypeError(path + ' requires a decimal string');
      return;
    }
    if (schema.type === 'object') {
      if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new TypeError(path + ' requires an object');
      for (const key of schema.required) {
        if (!Object.hasOwn(value, key)) throw new TypeError(path + '.' + key + ' is required');
      }
      for (const [key, item] of Object.entries(value)) {
        if (!Object.hasOwn(schema.properties, key)) throw new TypeError(path + '.' + key + ' is unexpected');
        validate(schema.properties[key], item, path + '.' + key);
      }
      return;
    }
    if (!Number.isFinite(value) || (schema.type === 'integer' && !Number.isInteger(value))) {
      throw new TypeError(path + ' requires a finite ' + schema.type);
    }
    range(value >= schema.minimum && value <= schema.maximum, path + ' outside ' + schema.minimum + '–' + schema.maximum);
  }

  function checkSupply({ volts, frequencies }, { siteV, phases, hz }) {
    range(volts.includes(siteV) && frequencies.includes(hz), 'Supply does not match the site locale');
    range(siteV < 380 || phases === 3, '380/400 V requires a three-phase feeder');
  }

  // Studio v1 uses a canonical property order, including the explicit null pack mode.
  function flatIntent({ productId, envDomain, pitchUm, wMm, hMm }, { market, siteV, phases, cols, rows }) {
    return {
      bitDepth: 8, catalogVersion, controller: 'novastar', envDomain, fps: 60,
      hMm: rows * hMm, lamp: 'std', market, packMode: null, phases, pitchUm, productId,
      shape: { kind: 'flat' }, siteV, tier: 'standard', v: 1, wMm: cols * wMm
    };
  }

  function intent(key, project) {
    const { market, siteV, phases, cols, rows } = project;
    range(Object.hasOwn(catalog, key) && catalog[key].approvalStatus === approved, 'Studio approval required');
    const product = catalog[key];
    range(product.markets.includes(market) && [1, 3].includes(phases), 'Invalid market or phase count');
    checkSupply({ volts: markets[market].volts, frequencies: [markets[market].hz] }, { siteV, phases, hz: markets[market].hz });
    range([cols, rows, cols * product.wMm, rows * product.hMm].every(n => Number.isSafeInteger(n) && n > 0),
      'A whole positive cabinet grid is required');
    return flatIntent(product, project);
  }

  function encodeQuote(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    const encoded = btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    return 'https://www.chipshow.com/contact/?studio_cfg=' + encoded;
  }

  function quoteURL(key, project) {
    return encodeQuote(intent(key, project));
  }

  function buildQuote(input) {
    validate(WEBMCP_TOOLS[3].inputSchema, input, 'quote');
    const { locale, sku, grid } = input;
    const product = catalog[sku];
    const profile = localeProfiles[locale];
    const { supply = profile.supply } = input;
    checkSupply(profile, supply);
    const review = reason => ({
      mode: 'review', reason,
      url: 'mailto:manager@chipshow.com?subject=' + encodeURIComponent('Chipshow ' + product.name + ' · ' + locale + ' · Engineering review')
    });
    if (product.productId === null) return review('BOM');
    if (product.approvalStatus === listed) return review('CATALOG_ONLY');
    if (!product.markets.includes(profile.market)) return review('MARKET');
    if (!grid) return review('GRID');
    const payload = flatIntent(product, { market: profile.market, ...supply, ...grid });
    return { mode: 'quote', url: encodeQuote(payload) };
  }

  const unitUm = { ft: 304800n, m: 1000000n };
  // Input dimensions are rounded once, to the nearest micrometre.
  function micrometres(decimal, unit) {
    range(Object.hasOwn(unitUm, unit) && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(decimal), 'Invalid opening or unit');
    return dimensionUm(decimal, unit);
  }

  function dimensionUm(decimal, unit) {
    const [whole, fraction = ''] = decimal.split('.');
    const scale = 10n ** BigInt(fraction.length);
    return (BigInt(whole + fraction) * unitUm[unit] + scale / 2n) / scale;
  }

  function positive(fields) {
    for (const [key, value] of Object.entries(fields)) {
      if (typeof value !== 'bigint') throw new TypeError(key + ' must be a bigint');
      range(value > 0n, key + ' must be positive');
    }
  }

  function integer(n) {
    const value = Number(n);
    range(Number.isSafeInteger(value), 'Integer exceeds JSON precision');
    return value;
  }

  function tile(width, height, cabinetWidth, cabinetHeight) {
    positive({ width, height, cabinetWidth, cabinetHeight });
    const columns = width / cabinetWidth;
    const rows = height / cabinetHeight;
    const gapWidthUm = width % cabinetWidth;
    const gapHeightUm = height % cabinetHeight;
    return {
      columns, rows, count: columns * rows, gapWidthUm, gapHeightUm,
      exact: gapWidthUm === 0n && gapHeightUm === 0n
    };
  }

  function geometry({ columns, rows, count, gapWidthUm, gapHeightUm, exact }, w, h) {
    const joints = count > 0n ? 2n * count - columns - rows : 0n;
    const width = columns * BigInt(w);
    const height = rows * BigInt(h);
    return {
      cols: integer(columns), rows: integer(rows), count: integer(count), joints: integer(joints),
      widthMm: integer(width), heightMm: integer(height), areaM2: integer(width * height) / 1e6,
      gapWUm: integer(gapWidthUm), gapHUm: integer(gapHeightUm), exact
    };
  }

  // v3.2 accepts a named cabinet in mm. Four bigint arguments use calculator.mts units.
  function fit(width, height, cabinet, cabinetHeight) {
    if (typeof cabinet === 'bigint') return tile(width, height, cabinet, cabinetHeight);
    const { w = cabinet.wMm, h = cabinet.hMm, name } = cabinet;
    const g = geometry(tile(width, height, BigInt(w) * 1000n, BigInt(h) * 1000n), w, h);
    return {
      name, cols: g.cols, rows: g.rows, count: g.count, joints: g.joints,
      width: g.widthMm, height: g.heightMm, gapW: g.gapWUm / 1000, gapH: g.gapHUm / 1000, area: g.areaM2
    };
  }

  function portPlan(count, pixelsWide, pixelsHigh, portBudgetPx, primaryOutputs, deviceBudgetPx) {
    positive({ count, pixelsWide, pixelsHigh, portBudgetPx, primaryOutputs, deviceBudgetPx });
    return pack(count, pixelsWide, pixelsHigh, portBudgetPx, primaryOutputs, deviceBudgetPx);
  }

  function pack(count, pixelsWide, pixelsHigh, portBudgetPx, primaryOutputs, deviceBudgetPx) {
    const cabinetPx = pixelsWide * pixelsHigh;
    const perPort = portBudgetPx / cabinetPx;
    range(perPort > 0n, 'One intact cabinet exceeds the port budget');
    const totalPx = count * cabinetPx;
    const primaryPorts = (count + perPort - 1n) / perPort;
    const pixelOnlyMinimum = (totalPx + portBudgetPx - 1n) / portBudgetPx;
    const enoughOutputs = primaryOutputs === null ? null : primaryPorts <= primaryOutputs;
    const withinDeviceBudget = totalPx <= deviceBudgetPx;
    return {
      perPort, primaryPorts, pixelOnlyMinimum, totalPx, headroom: deviceBudgetPx - totalPx,
      enoughOutputs, withinDeviceBudget, withinLimits: enoughOutputs && withinDeviceBudget
    };
  }

  function louverOpenFraction(pitch, gap) {
    positive({ pitch, gap });
    range(gap < pitch, 'Clear gap must be smaller than bar pitch');
    return { numerator: gap, denominator: pitch, barHeight: pitch - gap };
  }

  function ports(count, pixels) {
    const total = count * pixels ** 2;
    const plans = profiles.map(([name, budget, outputs]) => {
      const capacity = Math.floor(budget / pixels ** 2);
      if (!capacity) throw new RangeError('One cabinet exceeds the port budget');
      const needed = Math.ceil(count / capacity);
      return { name, budget, capacity, needed, outputs, exceeded: needed > outputs };
    });
    return { total, plans, exceeded: total > chassis };
  }

  function planFor({ cols, rows, count }, { pxW, pxH }, mxOutputs) {
    if (!count || pxW === null) return null;
    const nativeW = BigInt(cols) * BigInt(pxW);
    const nativeH = BigInt(rows) * BigInt(pxH);
    const totalPx = nativeW * nativeH;
    const headroom = BigInt(chassis) - totalPx;
    const plans = profiles.map(([, budget, physical], index) => {
      const outputs = [null, mxOutputs, physical][index];
      const p = pack(BigInt(count), BigInt(pxW), BigInt(pxH), BigInt(budget),
        outputs === null ? null : BigInt(outputs), BigInt(chassis));
      return {
        budget, outputs, perPort: integer(p.perPort), primaryPorts: integer(p.primaryPorts),
        pixelOnlyMinimum: integer(p.pixelOnlyMinimum),
        enoughOutputs: p.enoughOutputs, withinLimits: p.withinLimits
      };
    });
    return {
      nativeW: integer(nativeW), nativeH: integer(nativeH), totalPx: integer(totalPx),
      headroom: integer(headroom), withinDeviceBudget: headroom >= 0n, profiles: plans
    };
  }

  function wallFor(sku, layout, mxOutputs = 20) {
    const product = catalog[sku];
    const { wMm, hMm } = product;
    const cw = BigInt(wMm) * 1000n;
    const ch = BigInt(hMm) * 1000n;
    const width = 'cols' in layout ? BigInt(layout.cols) * cw : dimensionUm(layout.width, layout.unit);
    const height = 'rows' in layout ? BigInt(layout.rows) * ch : dimensionUm(layout.height, layout.unit);
    const fit = geometry(tile(width, height, cw, ch), wMm, hMm);
    const plan = planFor(fit, product, mxOutputs);
    return { sku, fit, plan, voidPct: sku === 'trans' ? voidPercent : 0 };
  }

  function runPorts(input) {
    validate(WEBMCP_TOOLS[1].inputSchema, input, 'ports');
    return wallFor(input.sku, input.layout, input.mxOutputs);
  }

  function sunlight({ native, calibration, thermal, lux, reflectance, black, contrast }) {
    const d65 = 1 - calibration / 100;
    const hot = 1 - thermal / 100;
    const l65 = native * d65;
    const l50 = l65 * hot;
    const glare = lux * reflectance / Math.PI;
    const acr = (l50 + glare) / (black + glare);
    const required = Math.ceil((contrast * (black + glare) - glare) / (d65 * hot));
    return { l65, l50, glare, acr, required, meets: acr >= contrast };
  }

  function night(illuminated, ambient) {
    const delta = (Math.round(illuminated * 1000) - Math.round(ambient * 1000)) / 1000;
    return { delta, pass: delta <= 0.30 };
  }

  function windUS(area, { speed, kh, kzt, ke, kd, gust, cf }) {
    const pressure = 0.613 * kh * kzt * ke * speed ** 2;
    return { pressure, force: pressure * kd * gust * cf * area / 1000 };
  }

  function windEU(area, { density, velocity, intensity, structure, cf }) {
    const pressure = (1 + 7 * intensity) * 0.5 * density * velocity ** 2;
    return { pressure, force: structure * cf * pressure * area / 1000 };
  }

  // All leakage arithmetic is integral microamperes, including the strict limit.
  function leakage({ supplies, perSupply, extra, base, testCount }) {
    const perCabinet = supplies * perSupply + extra;
    const total = base + testCount * perCabinet;
    const limit = Math.max(0, Math.floor((8999 - base) / perCabinet));
    return { limit, total, pass: total < 9000 };
  }

  function electrical({ count, maximum, average, mass, siteV, phases, pf, branch, market }, rcd) {
    const branchV = siteV === 400 ? 230 : siteV;
    range(maximum === null || average === null || average <= maximum, 'Average watts exceed maximum');
    const total = rating => rating === null ? null : rating * count;
    const wall = { averageW: total(average), weight: total(mass), branchV, blocked: siteV > 240 };
    if (maximum === null) {
      return { ...wall, peakW: null, peak: null, design: null, thermal: null, capacity: null, circuits: null };
    }
    const peakW = maximum * count;
    const peak = peakW / (siteV * pf * (phases === 3 ? Math.sqrt(3) : 1));
    if (market === null) {
      return { ...wall, peakW, peak, branchV: null, design: null, thermal: null, capacity: null, circuits: null };
    }
    const design = 1.25 * peak;
    const thermal = siteV === 277 ? null : Math.floor(branch * branchV * pf / (1.25 * maximum));
    const capacity = market === 'EU' ? Math.min(thermal, rcd.limit) : thermal;
    const circuits = capacity ? Math.ceil(count / capacity) : null;
    return { ...wall, peakW, peak, design, thermal, capacity, circuits };
  }

  // Compare decimal limits on a common scale (e.g. 0.9 - 0.6 equals exactly 0.3).
  function decimalTerms(values) {
    const terms = values.map(value => {
      const [mantissa, exponent = '0'] = String(value).split('e');
      const [whole, fraction = ''] = mantissa.split('.');
      return { digits: BigInt(whole + fraction), places: fraction.length - Number(exponent) };
    });
    const scale = Math.max(...terms.map(t => t.places));
    return terms.map(t => t.digits * 10n ** BigInt(scale - t.places));
  }

  function operating({ dayH, dayW, eveningH, eveningW, standbyH, standbyW }) {
    const [day, evening, standby, fullDay] = decimalTerms([dayH, eveningH, standbyH, 24]);
    range(day + evening + standby === fullDay, 'Schedule must total 24 hours');
    const daily = (dayH * dayW + eveningH * eveningW + standbyH * standbyW) / 1000;
    const annual = 365 * daily;
    const saved = (dayW - eveningW) * eveningH * 365 / 1000;
    const saving = (1 - eveningW / dayW) * 100;
    const costs = [0.19, 0.20, 0.21].map(rate => ({ rate, cost: annual * rate }));
    return { daily, annual, saved, saving, costs };
  }

  function runOutdoor(input) {
    validate(WEBMCP_TOOLS[0].inputSchema, input, 'outdoor');
    const { locale } = input;
    const profile = localeProfiles[locale];
    const { market } = profile;
    const v = { ...outdoorDefaults(locale, input.sku), ...input };
    checkSupply(profile, v.supply);
    range(!v.night || market === 'US', 'Night checks require the US profile');
    range(!v.rcd || market === 'EU', 'RCD checks require an EU profile');
    range(!v.wind || market === ('speed' in v.wind ? 'US' : 'EU'), 'Wind inputs must match the site locale');
    range(!v.branch || market !== null, 'Local branch sizing requires engineering review');
    range(!v.night || v.night.illuminated >= v.night.ambient, 'Illuminated reading must be at least ambient');
    const wall = wallFor(v.sku, v.opening);
    const { areaM2, count } = wall.fit;
    const result = {
      ...wall, supply: v.supply, sun: sunlight(v.sun),
      night: v.night ? night(v.night.illuminated, v.night.ambient) : null,
      wind: null, rcd: null, power: null, operating: operating(v.schedule)
    };
    const protection = v.rcd ? leakage(v.rcd) : null;
    if (protection) {
      const { total, limit, pass } = protection;
      result.rcd = { totalUa: total, limit, pass };
    }
    const load = electrical({ count, market, ...v.ratings, ...v.supply, pf: v.pf, branch: v.branch }, protection);
    if (!count) return result;
    if (v.wind) {
      const wind = market === 'US' ? windUS : windEU;
      const { pressure, force } = wind(areaM2, v.wind);
      result.wind = { pressurePa: pressure, forceKN: force };
    }
    const { averageW, weight, peakW, peak, design, branchV, blocked, thermal, capacity, circuits } = load;
    result.power = {
      averageW, weightKg: weight, peakW, peakA: peak, designA: design, branchV: market === null || v.supply.siteV === 277 ? null : branchV,
      blocked: blocked || capacity === 0, thermal, capacity, circuits
    };
    return result;
  }

  function selectPitch(scene, limit) {
    if (scene === 'glass') return 'trans';
    const candidates = scenes[scene].candidates.filter(key => catalog[key].pxW !== null && catalog[key].pitchUm <= limit * 1000);
    if (!candidates.length) return null;
    return candidates.reduce((a, b) => catalog[b].pitchUm > catalog[a].pitchUm ? b : a);
  }

  // Center the source at 1:1. Odd spare pixels go on the trailing edges.
  function padding([x, y]) {
    const left = Math.floor(x / 2);
    const top = Math.floor(y / 2);
    return { left, right: x - left, top, bottom: y - top };
  }

  function runPitch(input) {
    validate(WEBMCP_TOOLS[2].inputSchema, input, 'pitch');
    const { scene, view, k, target, camera } = { ...pitchDefaults(input.locale, input.scene), ...input };
    const metres = view.unit === 'ft' ? .3048 : 1;
    const nearM = Number(view.near) * metres;
    const farM = Number(view.far) * metres;
    range(nearM > 0 && nearM < farM, 'Viewing distance requires 0 < near < far');
    const pitchLimitMm = nearM / k;
    const { sku = selectPitch(scene, pitchLimitMm) } = input;
    const product = sku === null ? null : catalog[sku];
    const pitchMm = product ? product.pitchUm / 1000 : null;
    const denominator = camera.denominator === null ? 2 * camera.fps : camera.denominator;
    const refresh = [3840, 7680].map(hz => ({
      hz, cycles: hz / denominator, fractional: hz % denominator !== 0
    }));
    const result = {
      scene, sku, nearM, farM, k, pitchLimitMm, pitchMm,
      fits: product ? pitchMm <= pitchLimitMm : null,
      blendM: product ? pitchMm / (2000 * Math.tan(Math.PI / 21600)) : null,
      practicalM: product ? [pitchMm, 1.5 * pitchMm] : null,
      snellenMm: 2000 * farM * Math.tan(5 * Math.PI / 21600), bdmMm: 5 * farM,
      voidPct: sku === 'trans' ? voidPercent : null, target,
      fit: null, plan: null, surplusPx: null, exposureS: 1 / denominator, refresh
    };
    if (!product || product.pxW === null) return result;
    const [width, height] = targets[target];
    const cols = Math.ceil(width / product.pxW);
    const rows = Math.ceil(height / product.pxH);
    const { fit, plan } = wallFor(sku, { cols, rows });
    return { ...result, fit, plan, surplusPx: [plan.nativeW - width, plan.nativeH - height] };
  }

  function signageName({ sku, pitchUm }) {
    if (sku === 'p10') return 'C-Slim P10 Outdoor';
    const series = sku === 'shine' ? 'C-Shine-Plus' : catalog[sku].name;
    return series.includes(' P') ? series : series + ' P' + pitchUm / 1000;
  }

  // Presentation units only. Keep the API and all intermediate totals in SI.
  function signageMeasurements(result) {
    const { locale, fit, power, details } = result;
    const us = locale === 'en';
    const um = us ? 304800 : 1000000;
    const weight = kg => kg === null ? null : us ? kg / .45359237 : kg;
    const measurements = {
      name: signageName(result), gapW: fit.gapWUm / um, gapH: fit.gapHUm / um,
      weight: weight(power.weightKg), activeW: fit.widthMm * 1000 / um, activeH: fit.heightMm * 1000 / um
    };
    if (details.mode === 'rental') return { ...measurements, column: weight(details.columnKg) };
    const perFace = total => total === null ? null : total / details.faces;
    return {
      facePeak: perFace(power.peakW), faceAverage: perFace(power.averageW), faceWeight: perFace(measurements.weight),
      ...measurements, depth: details.depthSavedMm / (us ? 304.8 : 1),
      area: details.savedM2 === null ? null : details.savedM2 / (us ? .3048 ** 2 : 1)
    };
  }

  function plannerQuote({ locale, supply, job }, { cols, rows, count }) {
    const { sku } = job;
    const review = reason => ({
      mode: 'review', reason, url: 'mailto:manager@chipshow.com?subject=' +
        encodeURIComponent('Chipshow ' + signageName(job) + ' · ' + locale + ' · Outdoor ' + job.mode + ' engineering review')
    });
    if (!count || cols > 2000 || rows > 2000) return review('GRID');
    if (sku === 'fit' || sku === 'shine') return review('CATALOG_ONLY');
    if (Object.hasOwn(additions, sku)) return review('BOM');
    if (!localeProfiles[locale].market) return review('MARKET');
    return buildQuote({ locale, sku, supply, grid: { cols, rows } });
  }

  function circuitPlan({ locale, branchV, breakerA, pf, factor, baseUa }, { count, maximum, leak }) {
    if (!count) return { capacity: null, circuits: 0 };
    if ([branchV, breakerA, pf, factor, maximum].includes(null)) return { capacity: null, circuits: null };
    let capacity = Math.floor(branchV * breakerA * pf / (factor * maximum));
    if (locale === 'de') {
      if (baseUa === null || leak === null) return { capacity: null, circuits: null };
      if (baseUa >= 9000) capacity = 0;
      else if (leak) capacity = Math.min(capacity, Math.floor((8999 - baseUa) / leak));
    }
    return { capacity, circuits: capacity ? Math.ceil(count / capacity) : null };
  }

  function plannerPower({ supply, pf, factor, branchV }, formats, branches) {
    const used = formats.filter(f => f.count);
    const sum = key => used.length && used.every(f => f[key] !== null)
      ? used.reduce((total, f) => total + f.count * f[key], 0) : null;
    const peakW = sum('maximum');
    const { siteV, phases } = supply;
    const peakA = peakW === null || pf === null ? null : peakW / (siteV * pf * (phases === 3 ? Math.sqrt(3) : 1));
    const designA = peakA === null || factor === null ? null : peakA * factor;
    const circuits = used.length && branches.every(b => b.circuits !== null)
      ? branches.reduce((total, b) => total + b.circuits, 0) : null;
    return {
      peakW, averageW: sum('average'), weightKg: sum('mass'), peakA, designA,
      branchV, circuits, blocked: circuits === null
    };
  }

  function signDetails(job, fit, branch) {
    const { mode, faces, nightNits, limitNits, onFc, ambientFc } = job;
    const rearAisleMm = job.service === 'front' ? 0 : 750;
    const depthSavedMm = 750 - rearAisleMm;
    const savedM2 = fit.count ? fit.widthMm * depthSavedMm / 1e6 : null;
    const pass = nightNits === null || limitNits === null ? null : nightNits <= limitNits;
    const dimPct = pass === null ? null : pass ? 0 : 100 * (nightNits - limitNits) / nightNits;
    const deltaFc = onFc === null || ambientFc === null ? null : onFc - ambientFc;
    let glarePass = null;
    if (deltaFc !== null) {
      const [on, ambient, threshold] = decimalTerms([onFc, ambientFc, .3]);
      glarePass = on - ambient <= threshold;
    }
    return { mode, faces, rearAisleMm, depthSavedMm, savedM2, pass, dimPct, deltaFc, glarePass, branch };
  }

  function runSignageRental(input, routeLocale) {
    validate(WEBMCP_TOOLS[4].inputSchema, input, 'signage');
    const { locale, opening, supply, job, branchV, baseUa } = input;
    const { sku, pitchUm, mode } = job;
    if (arguments.length > 1) range(routeLocale !== undefined && locale === routeLocale, 'Tool locale must match page locale');
    const site = signageSupply[locale];
    checkSupply(site, supply);
    range(branchV === null || site.branches.includes(branchV), 'Verify local branch voltage');
    range(opening.unit === localeProfiles[locale].opening.unit, 'Opening unit must match page locale');
    range(variants[sku][2].includes(pitchUm), 'Invalid outdoor series pitch');
    const sign = mode === 'signage';
    const ratings = sign ? [{ maximum: job.maximum, average: job.average, mass: job.mass, leak: job.leakUa }]
      : [500, 1000].map(h => ({
        maximum: job['max' + h], average: job['avg' + h], mass: job['kg' + h], leak: job['leak' + h + 'Ua']
      }));
    range(locale === 'de' || (baseUa === null && ratings.every(f => f.leak === null)), 'Leakage profile is German only');
    const { wMm, hMm } = catalog[sku];
    const metre = !sign && wMm === 1000;
    if (metre) range(Object.values(ratings[0]).every(v => v === null), 'C-Carbon uses only 1000×1000 mm ratings');
    if (sku === 'carc') range(Object.values(ratings[1]).every(v => v === null), 'C-Arc has no tall format');
    const spec = verified[sku];
    if (spec) {
      const rating = ratings[metre ? 1 : 0];
      range(rating.average === null && rating.mass === null, sku + ' uses verified average power and mass');
      range(spec.maxW === null || rating.maximum === null, sku + ' uses verified peak power');
      rating.mass = spec.kg;
      rating.average = spec.avgW;
      if (spec.maxW !== null) rating.maximum = spec.maxW;
    }
    for (const { maximum, average } of ratings) {
      range(maximum === null || average === null || average <= maximum, 'Average watts exceed maximum');
    }
    if (sign) {
      range(locale === 'en' || (job.onFc === null && job.ambientFc === null), 'Glare readings are US only');
      range(job.onFc === null || job.ambientFc === null || job.onFc >= job.ambientFc, 'Sign on must be at least ambient');
    }

    // Only dual-height frames can replace two half-metre courses with one tall row.
    const { cols, rows: courses, widthMm, heightMm, gapWUm, gapHUm, exact } = wallFor(sku, opening).fit;
    const paired = variants[sku][1].length === 2 ? Math.floor(courses / 2) : 0;
    const rows1000 = metre ? courses : paired;
    const rows500 = !sign && hMm === 500 ? courses - 2 * paired : 0;
    const rows = courses - paired;
    const fit = { cols, rows, count: cols * rows, widthMm, heightMm, gapWUm, gapHUm, exact };
    const totalCabinets = fit.count * (sign ? job.faces : 1);
    const counts = sign ? [totalCabinets] : [cols * rows500, cols * rows1000];
    const formats = ratings.map((f, i) => ({ ...f, count: counts[i] }));
    const branches = formats.map(f => circuitPlan(input, f));
    const power = plannerPower(input, formats, branches);
    const quote = plannerQuote(input, fit);
    const result = { locale, sku, pitchUm, fit, totalCabinets, power, quote };
    if (sign) return { ...result, details: signDetails(job, fit, branches[0]) };

    const [n500, n1000] = counts;
    const { support, denominator } = job;
    const columnKg = power.weightKg === null ? null : power.weightKg / cols;
    const cases500 = Math.ceil(n500 / job.case500);
    const cases1000 = Math.ceil(n1000 / job.case1000);
    const details = {
      mode, support, rows1000, rows500, n1000, n500,
      hangingBars: support === 'flown' && totalCabinets ? cols : 0,
      columnKg,
      generatorKva: power.peakW === null ? null : Math.ceil(7 * power.peakW / 4000),
      refresh: [3840, 7680].map(hz => ({ hz, cycles: hz / denominator, fractional: hz % denominator !== 0 })),
      cases500, cases1000, cases: cases500 + cases1000, branch500: branches[0], branch1000: branches[1]
    };
    return { ...result, details };
  }

  const executors = [runOutdoor, runPorts, runPitch, buildQuote, runSignageRental];
  function executeWebMcp(name, input, routeLocale) {
    const index = WEBMCP_TOOLS.findIndex(spec => spec.name === name);
    range(index >= 0, 'Unknown Chipshow tool: ' + name);
    const result = executors[index](input, routeLocale);
    if (index !== 4) range(routeLocale === undefined || input.locale === routeLocale, 'Tool locale must match page locale');
    return { content: [{ type: 'text', text: JSON.stringify(result) }], structuredContent: result };
  }

  // SVG text is numerical or a pinned SKU. No page locale, DOM or ICU dependencies.
  const coord = n => Number(n.toFixed(2));
  const mm = n => Number(n.toFixed(3));
  const pos = (x, y) => 'x="' + coord(x) + '" y="' + coord(y) + '"';
  const size = (w, h) => 'width="' + coord(w) + '" height="' + coord(h) + '"';

  function canvas(id, box, title, description, drawing) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box}" role="img" dir="ltr" direction="ltr" aria-labelledby="${id}-title ${id}-desc" font-family="Manrope, sans-serif" font-size="16" font-weight="650" fill="#0F172A">
<title id="${id}-title">${title}</title><desc id="${id}-desc">${description}</desc>
<defs><pattern id="${id}-dot" patternUnits="userSpaceOnUse" width="16" height="16"><circle cx="1" cy="1" r=".9" fill="#c4d4e3"/></pattern></defs>
<rect width="100%" height="100%" fill="#f5f9fc"/><rect width="100%" height="100%" fill="url(#${id}-dot)"/>
${drawing}</svg>`;
  }

  function wallSvg(id, { fit: g, sku }, signals) {
    const width = g.widthMm + g.gapWUm / 1000;
    const height = g.heightMm + g.gapHUm / 1000;
    const scale = Math.min(601 / width, 159 / height);
    const w = g.widthMm * scale;
    const h = g.heightMm * scale;
    const x = 458 - w / 2;
    const y = 130 - h / 2;
    const left = 458 - width * scale / 2;
    const top = 130 - height * scale / 2;
    const right = 916 - left;
    const bottom = 260 - top;
    const opening = `${mm(width)} × ${mm(height)} mm`;
    const active = `${g.cols} × ${g.rows} = ${g.count}  ·  ${g.widthMm} × ${g.heightMm} mm`;
    const gaps = `Δ ${g.gapWUm / 1000} / ${g.gapHUm / 1000} mm`;
    const face = g.count ? gridFace(id, x, y, w, h, g.cols, g.rows, sku === 'trans') : '';
    const key = signals.map((label, i) => `<text x="78" y="${103 + i * 28}">${label}</text>`).join('');
    return canvas(id, '880 265', 'Chipshow ' + catalog[sku].name, [opening, active, gaps, ...signals].join(' · '),
      `<g fill="none" stroke="#006BB6" stroke-width="1.25">
<rect ${pos(left, top)} ${size(width * scale, height * scale)} stroke-dasharray="5 4"/>
<path d="M${coord(left)} 29v13m0-7H${coord(right)}m0-6v13M${coord(right + 8)} ${coord(top)}h12m-6 0V${coord(bottom)}m-6 0h12"/>
</g>${face}
<g text-anchor="middle"><text x="458" y="23" fill="#006BB6">${opening}</text>
<text transform="translate(${coord(right + 36)} 130) rotate(-90)" fill="#006BB6">${mm(height)} mm</text>
<g fill="#01633D">${key}</g><text x="458" y="232">${active}</text>
<text x="458" y="254" fill="#475569">${gaps}</text></g>`);
  }

  function gridFace(id, x, y, w, h, cols, rows, glass) {
    const cw = w / cols;
    const ch = h / rows;
    const divisions = glass ? Array.from({ length: 11 }, (_, i) =>
      `<path d="M${coord(cw * .03)} ${coord(ch * (i + 1) / 12)}h${coord(cw * .94)}" stroke="#b3d8df" stroke-width="${coord(ch * .04)}"/>`).join('')
      : `<path d="M${coord(cw / 2)} 0v${coord(ch)}M0 ${coord(ch / 2)}h${coord(cw)}" stroke="#205062" stroke-width=".85"/>`;
    return `<defs><pattern id="${id}-face" ${pos(x, y)} ${size(cw, ch)} patternUnits="userSpaceOnUse">
<rect ${size(cw, ch)} fill="#123949" stroke="#91c4cc" stroke-width="1.2"/>${divisions}
</pattern></defs><rect ${pos(x, y)} ${size(w, h)} fill="url(#${id}-face)" stroke="#102d3e" stroke-width="1.75"/>`;
  }

  function renderSignageRentalSvg(result, mount = 'pylon') {
    const { fit: g, details: d, locale, totalCabinets } = result;
    const sign = d.mode === 'signage';
    const id = 'cs-' + d.mode;
    const unit = locale === 'en' ? 'ft' : 'm';
    const distance = um => mm(um / Number(unitUm[unit]));
    const width = g.widthMm + g.gapWUm / 1000;
    const height = g.heightMm + g.gapHUm / 1000;
    const scale = Math.min(560 / width, 164 / height);
    const w = g.widthMm * scale;
    const h = g.heightMm * scale;
    const x = 440 - w / 2;
    const y = 146 - h / 2;
    const opening = `${distance(width * 1000)} × ${distance(height * 1000)} ${unit}`;
    const gaps = `Δ ${distance(g.gapWUm)} / ${distance(g.gapHUm)} ${unit}`;
    const quantity = sign ? `${g.cols} × ${g.rows} × ${d.faces} = ${totalCabinets}`
      : catalog[result.sku].wMm === 1000 ? `${g.cols} × ${g.rows} = ${totalCabinets} · 1000×1000 mm`
      : `${d.n1000} × 1000 + ${d.n500} × 500 mm`;
    const border = `<rect ${pos(440 - width * scale / 2, 146 - height * scale / 2)} ${size(width * scale, height * scale)} fill="none" stroke="#006BB6" stroke-dasharray="5 4"/>`;
    let installation = '';
    if (sign && g.count) {
      const base = {
        pylon: '<path d="M428 0h24V35h22v5h-68v-5h22Z"/>',
        monument: `<rect x="${coord(x + w / 10)}" width="${coord(w * .8)}" height="20"/>`,
        flush_wall: `<rect ${pos(x - 8, -h - 8)} ${size(w + 16, h + 16)} fill="#d3e2ea"/>`
      }[mount];
      installation = `<g transform="translate(0 ${coord(y + h)})" fill="#678293" stroke="#274b62">${base}</g>` +
        gridFace(id, x, y, w, h, g.cols, g.rows, false);
    }
    if (!sign && g.count) {
      const step = w / g.cols;
      const tall = d.rows1000 * 1000 * scale;
      const truss = `<defs><pattern id="cs-truss" patternUnits="userSpaceOnUse" width="28" height="12">
<path d="M0 12L14 0 28 12" stroke="#436478" fill="none" stroke-width="2"/></pattern>
<pattern id="cs-bars" y="12" patternUnits="userSpaceOnUse" width="${coord(step)}" height="17">
<path d="M${coord(step / 2)} 0v15M0 15H${coord(step)}" stroke="#01633D" stroke-width="3"/></pattern></defs>
<g transform="translate(${coord(x)} ${coord(y - 29)})"><rect x="-14" width="${coord(w + 28)}" height="12" fill="url(#cs-truss)" stroke="#294f64" stroke-width="2"/>
<rect y="12" width="${coord(w)}" height="17" fill="url(#cs-bars)"/></g>`;
      installation = d.support === 'flown' ? truss :
        `<rect ${pos(x - 14, y + h)} ${size(w + 28, 9)} fill="#436478"/>`;
      if (d.rows1000) installation += gridFace(id + '-tall', x, y, w, tall, g.cols, d.rows1000, false);
      if (result.sku === 'ccarbon892') installation +=
        `<defs><pattern id="cs-mesh" patternUnits="userSpaceOnUse" width="5" height="5">
<circle cx="2.5" cy="2.5" r="1.5" fill="#b1e4dc" opacity=".48"/></pattern></defs>
<rect ${pos(x, y)} ${size(w, h)} fill="url(#cs-mesh)"/>`;
      if (d.rows500) installation += gridFace(id + '-square', x, y + tall, w, h - tall, g.cols, d.rows500, false);
      if (d.rows1000 && d.rows500) installation +=
        `<path d="M${coord(x)} ${coord(y + tall)}h${coord(w)}" stroke="#52dfbb" stroke-width="3"/>`;
    }
    return canvas(id, '880 308', 'Chipshow ' + signageName(result), [opening, quantity, gaps].join(' · '),
      `${border}${installation}<g text-anchor="middle" font-size="19">
<text x="440" y="24" fill="#006BB6">${opening}</text><text x="440" y="295" fill="#01633D">${quantity}</text>
<text transform="translate(115 146) rotate(-90)" fill="#475569" font-size="15">${gaps}</text>
<text transform="translate(775 146) rotate(90)" font-size="16">${g.widthMm} × ${g.heightMm} mm</text></g>`);
  }

  function renderOutdoorSvg(result) {
    const { sun, wind, supply } = result;
    const readings = [coord(sun.l50) + ' cd/m²', sun.acr.toFixed(2) + ':1', supply.siteV + ' V · ' + supply.hz + ' Hz'];
    if (wind) readings.push(wind.forceKN.toFixed(2) + ' kN');
    return wallSvg('cs-outdoor', result, readings);
  }

  function renderPortsSvg(result) {
    const { plan, voidPct } = result;
    const readings = plan ? ['8 bit · 60 Hz', ...plan.profiles.map((p, i) =>
      ['1G', 'MX40', 'CX40'][i] + ' × ' + p.primaryPorts)] : [voidPct ? voidPct + '%' : '—'];
    return wallSvg('cs-ports', result, readings);
  }

  function renderPitchSvg(result) {
    const { nearM, farM, blendM, sku, bdmMm, pitchLimitMm, scene } = result;
    const eye = distance => coord(48 + 704 * distance / farM);
    const near = eye(nearM);
    const far = eye(farM);
    const title = sku ? 'Chipshow ' + catalog[sku].name : 'P ≤ ' + coord(pitchLimitMm) + ' mm';
    const description = `${mm(nearM)}–${mm(farM)} m · BDM ${mm(bdmMm)} mm`;
    const screen = scene === 'glass' || sku === 'trans'
      ? Array.from({ length: 12 }, (_, i) => `<rect x="22" y="${coord(48 + i * 14)}" width="26" height="6"/>`).join('')
      : '<rect x="31" y="48" width="17" height="160" rx="2"/>';
    const marker = blendM !== null && blendM <= farM ? eye(blendM) : null;
    const blend = marker === null ? '' :
      `<g id="cs-pitch-blend" fill="#8b470b"><path d="M${marker} 43V233" stroke="#a35b16" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="${marker}" cy="43" r="4"/><text x="${Math.min(720, Math.max(90, marker))}" y="28" text-anchor="middle">1′ · ${blendM.toFixed(2)} m</text></g>`;
    return canvas('cs-pitch', '800 280', title, description,
      `<path d="M48 48L${far} 128 48 208Z" fill="#dbeefb" stroke="#006BB6" stroke-width="2"/>
<path d="M48 48L${near} 128 48 208Z" fill="#dcf3e8" stroke="#01633D" stroke-width="2"/>
<path d="M48 128H752M48 234H752" stroke="#7894a3" stroke-dasharray="4 4"/>
<g id="cs-pitch-screen" fill="#123949">${screen}</g>${blend}
<g fill="#01633D"><path d="M${near} 138V241" stroke="#01633D"/>
<circle id="cs-pitch-near" cx="${near}" cy="128" r="7" stroke="#fff" stroke-width="2"/>
<text x="${Math.max(65, Math.min(730, near))}" y="263" text-anchor="middle">${mm(nearM)} m</text></g>
<g fill="#006BB6"><path d="M752 138V183M752 226v15" stroke="#006BB6"/>
<circle id="cs-pitch-far" cx="${far}" cy="128" r="7" stroke="#fff" stroke-width="2"/>
<text x="764" y="204" text-anchor="end">${mm(farM)} m</text></g>`);
  }

  function freezeData(value) {
    for (const child of Object.values(value)) {
      if (child !== null && typeof child === 'object' && !Object.isFrozen(child)) freezeData(child);
    }
    return Object.freeze(value);
  }

  return freezeData({
    catalogVersion, catalog, markets, matrix, p10, architectures, chassis, voidArea, voidPercent,
    intent, quoteURL, unitUm, micrometres, fit, ports, sunlight, night, windUS, windEU, leakage, electrical, operating,
    localeProfiles, luxPresets, scenes, targets, outdoorDefaults, portsDefaults, pitchDefaults, legacyXR,
    tile, portPlan, louverOpenFraction, padding, runOutdoor, runPorts, runPitch, buildQuote,
    signageSupply, variants, verified, signageName, signageMeasurements, signageRentalDefaults, runSignageRental, renderSignageRentalSvg,
    WEBMCP_TOOLS, executeWebMcp, renderOutdoorSvg, renderPortsSvg, renderPitchSvg
  });
})();

if (typeof module !== 'undefined') module.exports = globalThis.CSLabEngine;
