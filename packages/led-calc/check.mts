import assert from 'node:assert/strict';
import bulletin from './examples/us_14x48_bulletin.json' with { type: 'json' };
import dooh from './examples/eu_6x3_dooh.json' with { type: 'json' };
import matrix from './examples/coex_5g_port_matrix.json' with { type: 'json' };
import facade from './examples/t04_transparent_facade_louver.json' with { type: 'json' };
import { tile, portPlan, louverOpenFraction, MX40_1G_V150, COEX_XR_5G_V101,
  CX40_5G_V150, MX40_OUTPUTS, CX40_OUTPUTS, CHASSIS_PIXELS } from './calculator.mts';

for (const spec of [bulletin, dooh]) {
  const [w,h] = spec.opening_um.map(BigInt);
  for (const row of spec.rows) {
    const [cw,ch] = row.tile_um.map(BigInt);
    const [columns,rows] = row.grid.map(BigInt);
    const [gapWidthUm,gapHeightUm] = row.spare_um.map(BigInt);
    assert.deepEqual(tile(w,h,cw,ch), { columns, rows, count: BigInt(row.count),
      gapWidthUm, gapHeightUm, exact: !gapWidthUm && !gapHeightUm });
    assert.equal(columns*cw + gapWidthUm, w);
    assert.equal(rows*ch + gapHeightUm, h);
  }
}
assert.equal(48n*304800n, 14630400n);
assert.equal(14n*304800n, 4267200n);
assert.equal(tile(1n, 5n, 2n, 2n).count, 0n);
assert.equal(tile(5n, 1n, 2n, 2n).count, 0n);
assert.equal(tile(2n**100n+1n, 2n, 2n, 2n).columns, 2n**99n);
for (const [h,c,r] of [[500n,16n,9n], [1000n,32n,9n]]) {
  const wall = tile(c*500000n,r*h*1000n,500000n,h*1000n);
  assert.equal(wall.exact, true);
  assert.equal(wall.columns*500n*9n, wall.rows*h*16n);
  assert.equal(wall.count,c*r);
}
assert.equal(tile(8000000n,4500000n,500000n,1000000n).gapHeightUm,500000n);

const p = 480n*270n;
assert.deepEqual(matrix.cabinet_px,[480,270]);
assert.equal(matrix.count,64);
assert.deepEqual([matrix.bits, matrix.frame_rate_hz], [8,60]);
assert.equal(CHASSIS_PIXELS,9000000n);
assert.deepEqual([MX40_OUTPUTS,CX40_OUTPUTS],[20n,6n]);
const limits = [MX40_1G_V150,COEX_XR_5G_V101,CX40_5G_V150];
assert.deepEqual(limits,[659722n,2592000n,2951200n]);
assert.equal(matrix.profiles.length,3);
for (const [i,b] of limits.entries()) {
  const profile = matrix.profiles[i];
  const outputs = i === 0 ? MX40_OUTPUTS : CX40_OUTPUTS;
  const plan = portPlan(64n,480n,270n,b,outputs,CHASSIS_PIXELS);
  assert.equal(b,BigInt(profile.budget_px));
  assert.equal(plan.perPort,[5n,20n,22n][i]);
  assert.equal(plan.primaryPorts,[13n,4n,3n][i]);
  assert.equal(plan.totalPx,8294400n);
  assert.equal(plan.headroom,705600n);
  assert.equal(plan.withinLimits,true);
  assert.equal(plan.primaryPorts,BigInt(profile.primary_groups.length));
  assert.equal(plan.perPort,BigInt(profile.per_port));
  assert.equal(profile.primary_groups.reduce((sum: number,n: number) => sum+n,0),64);
  for (const n of profile.primary_groups) assert.ok(n>0 && BigInt(n)*p<=b);
  assert.equal(portPlan(10n,512n,384n,b,outputs,CHASSIS_PIXELS).perPort,[3n,13n,15n][i]);
}
assert.deepEqual(portPlan(72n,480n,270n,limits[0],20n,CHASSIS_PIXELS), {
  perPort:5n,primaryPorts:15n,pixelOnlyMinimum:15n,totalPx:9331200n,headroom:-331200n,
  enoughOutputs:true,withinDeviceBudget:false,withinLimits:false });
assert.deepEqual(portPlan(10n,512n,384n,limits[0],3n,CHASSIS_PIXELS), {
  perPort:3n,primaryPorts:4n,pixelOnlyMinimum:3n,totalPx:1966080n,headroom:7033920n,
  enoughOutputs:false,withinDeviceBudget:true,withinLimits:false });
assert.equal(portPlan(20n,480n,270n,limits[1],1n,20n*p).withinLimits,true);
assert.equal(portPlan(20n,480n,270n,limits[1]-1n,1n,20n*p).withinLimits,false);
assert.equal(portPlan(20n,480n,270n,limits[1],1n,20n*p-1n).withinDeviceBudget,false);
assert.throws(()=>portPlan(1n,5n,2n,9n,1n,100n), /intact/);

const section = louverOpenFraction(BigInt(facade.pitch_um),BigInt(facade.gap_um));
assert.deepEqual(section,{numerator:20000n,denominator:40000n,barHeight:20000n});
assert.equal(section.numerator*2n,section.denominator);
assert.equal((facade.bars-1)*20*(1000-2*facade.rail_mm),facade.open_area_mm2);
assert.equal(facade.open_area_mm2/500000,0.4136);
assert.throws(()=>louverOpenFraction(40n,40n),RangeError);
assert.throws(()=>louverOpenFraction(40n,41n),RangeError);

// Reflect calls reproduce untyped JavaScript at the module boundary.
assert.throws(()=>Reflect.apply(tile,null,[14630400,4267200,500000,500000]),TypeError);
for (const fn of [tile,portPlan,louverOpenFraction]) {
  const args = fn===tile ? [10n,10n,2n,2n] : fn===portPlan ? [1n,2n,1n,4n,1n,4n] : [40n,20n];
  for (const bad of [1,1.5,'1',NaN,Infinity,false,null,undefined,{},0n,-1n]) {
    for (const i of args.keys()) {
      const input = args.map((x,j)=>i===j?bad:x);
      assert.throws(()=>Reflect.apply(fn,null,input),typeof bad==='bigint'?RangeError:TypeError);
    }
  }
}
console.log('Cabinet and port checks passed');
