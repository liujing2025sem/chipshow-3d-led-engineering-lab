/** Width first, integer micrometres. All profile limits are pixels at 8-bit, 60 Hz. */
export const MX40_1G_V150 = 659_722n;
export const COEX_XR_5G_V101 = 2_592_000n;
export const CX40_5G_V150 = 2_951_200n;
export const MX40_OUTPUTS = 20n;
export const CX40_OUTPUTS = 6n;
export const CHASSIS_PIXELS = 9_000_000n;

function positive(fields: Record<string, bigint>) {
  for (const [name, value] of Object.entries(fields)) {
    if (typeof value !== 'bigint') throw new TypeError(name + ' must be a bigint');
    if (value <= 0n) throw new RangeError(name + ' must be positive');
  }
}

export function tile(width: bigint, height: bigint, cabinetWidth: bigint, cabinetHeight: bigint) {
  positive({ width, height, cabinetWidth, cabinetHeight });
  const columns = width / cabinetWidth;
  const rows = height / cabinetHeight;
  const gapWidthUm = width % cabinetWidth;
  const gapHeightUm = height % cabinetHeight;
  return {
    columns, rows, count: columns * rows, gapWidthUm, gapHeightUm,
    exact: gapWidthUm === 0n && gapHeightUm === 0n,
  };
}

/** Budget must already account for operating mode and any narrow-load penalty. */
export function portPlan(count: bigint, pixelsWide: bigint, pixelsHigh: bigint,
                         portBudgetPx: bigint, primaryOutputs: bigint, deviceBudgetPx: bigint) {
  positive({ count, pixelsWide, pixelsHigh, portBudgetPx, primaryOutputs, deviceBudgetPx });
  const cabinetPx = pixelsWide * pixelsHigh;
  const perPort = portBudgetPx / cabinetPx;
  if (perPort === 0n) throw new RangeError('One intact cabinet exceeds the port budget');
  const totalPx = count * cabinetPx;
  const primaryPorts = (count + perPort - 1n) / perPort;
  const pixelOnlyMinimum = (totalPx + portBudgetPx - 1n) / portBudgetPx;
  const enoughOutputs = primaryPorts <= primaryOutputs;
  const withinDeviceBudget = totalPx <= deviceBudgetPx;
  return { perPort, primaryPorts, pixelOnlyMinimum, totalPx, headroom: deviceBudgetPx - totalPx,
    enoughOutputs, withinDeviceBudget, withinLimits: enoughOutputs && withinDeviceBudget };
}

/** Exact rational section only. Open fraction is never a direct wind-load reduction factor. */
export function louverOpenFraction(pitch: bigint, gap: bigint) {
  positive({ pitch, gap });
  if (gap >= pitch) throw new RangeError('Clear gap must be smaller than bar pitch');
  return { numerator: gap, denominator: pitch, barHeight: pitch - gap };
}
