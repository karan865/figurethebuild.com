import {
  ceilSafe,
  clampNonNegative,
  KG_PER_LB,
  lbToKg,
  lbToMetricTonnes,
  lbToShortTons,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type RebarMode = 'slab-grid' | 'footing';
export type RebarStandard = 'astm' | 'metric';

export interface RebarSizeSpec {
  id: string;
  label: string;
  standard: RebarStandard;
  diameterIn: number;
  diameterMm: number;
  weightLbPerFt: number;
  weightKgPerM: number;
}

const M_PER_FT = 0.3048;

export const REBAR_SIZES: readonly RebarSizeSpec[] = [
  // US ASTM standard bar weights (Caltrans Bridge Design Details, Table 13.1.1)
  { id: 'us-3', label: '#3 (3/8" · 9.5 mm)', standard: 'astm', diameterIn: 0.375, diameterMm: 9.525, weightLbPerFt: 0.376, weightKgPerM: 0.560 },
  { id: 'us-4', label: '#4 (1/2" · 12.7 mm)', standard: 'astm', diameterIn: 0.500, diameterMm: 12.7, weightLbPerFt: 0.668, weightKgPerM: 0.994 },
  { id: 'us-5', label: '#5 (5/8" · 15.9 mm)', standard: 'astm', diameterIn: 0.625, diameterMm: 15.875, weightLbPerFt: 1.043, weightKgPerM: 1.552 },
  { id: 'us-6', label: '#6 (3/4" · 19.1 mm)', standard: 'astm', diameterIn: 0.750, diameterMm: 19.05, weightLbPerFt: 1.502, weightKgPerM: 2.235 },
  { id: 'us-7', label: '#7 (7/8" · 22.2 mm)', standard: 'astm', diameterIn: 0.875, diameterMm: 22.225, weightLbPerFt: 2.044, weightKgPerM: 3.042 },
  { id: 'us-8', label: '#8 (1" · 25.4 mm)', standard: 'astm', diameterIn: 1.000, diameterMm: 25.4, weightLbPerFt: 2.670, weightKgPerM: 3.973 },
  // Metric bar masses = π/4 × d² × 7,850 kg/m³ (steel density implied by the Caltrans ASTM weights)
  { id: 'm-8', label: '8 mm', standard: 'metric', diameterIn: 8 / 25.4, diameterMm: 8, weightLbPerFt: roundClean((0.395 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 0.395 },
  { id: 'm-10', label: '10 mm', standard: 'metric', diameterIn: 10 / 25.4, diameterMm: 10, weightLbPerFt: roundClean((0.617 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 0.617 },
  { id: 'm-12', label: '12 mm', standard: 'metric', diameterIn: 12 / 25.4, diameterMm: 12, weightLbPerFt: roundClean((0.888 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 0.888 },
  { id: 'm-16', label: '16 mm', standard: 'metric', diameterIn: 16 / 25.4, diameterMm: 16, weightLbPerFt: roundClean((1.578 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 1.578 },
  { id: 'm-20', label: '20 mm', standard: 'metric', diameterIn: 20 / 25.4, diameterMm: 20, weightLbPerFt: roundClean((2.466 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 2.466 },
  { id: 'm-25', label: '25 mm', standard: 'metric', diameterIn: 25 / 25.4, diameterMm: 25, weightLbPerFt: roundClean((3.853 * M_PER_FT) / KG_PER_LB, 4), weightKgPerM: 3.853 },
];

export function getRebarSize(id: string): RebarSizeSpec {
  return REBAR_SIZES.find((r) => r.id === id) ?? REBAR_SIZES[1];
}

export interface RebarCalcInput {
  mode: RebarMode;
  length: number;
  width: number;
  spanUnit: LengthUnit;
  edgeCover: number;
  edgeCoverUnit: LengthUnit;
  spacingX: number;
  spacingY: number;
  spacingUnit: LengthUnit;
  doubleMat: boolean;
  // Footing mode
  continuousRuns: number;
  includeTies: boolean;
  tieSpacing: number;
  tieLoopLength: number;
  tieUnit: LengthUnit;
  // Bar & splice params
  barSizeId: string;
  stockLength: number;
  stockLengthUnit: LengthUnit;
  lapMultiple: number; // Editable default 40d
  wastePct: number;
}

export interface RebarCalcResult {
  barsAlongX: number;
  barsAlongY: number;
  barLengthXFt: number;
  barLengthYFt: number;
  totalBarsPlaced: number;
  gridIntersections: number;
  netSteelFt: number;
  lapSpliceLengthIn: number;
  totalSplices: number;
  lapExtraFt: number;
  totalSteelWithLapFt: number;
  totalSteelWithWasteFt: number;
  stockBarsRequired: number;
  weightLb: number;
  weightShortTons: number;
  weightKg: number;
  weightMetricTonnes: number;
}

function countSplicesForRun(runLenFt: number, stockLenFt: number, lapLenFt: number): number {
  if (runLenFt <= stockLenFt + 1e-9 || stockLenFt <= lapLenFt) return 0;
  const effectiveAdvance = Math.max(0.25, stockLenFt - lapLenFt);
  return Math.ceil((runLenFt - stockLenFt - 1e-9) / effectiveAdvance);
}

export function calculateRebar(input: RebarCalcInput): RebarCalcResult {
  const bar = getRebarSize(input.barSizeId);
  const stockLenFt = clampNonNegative(toFeet(input.stockLength, input.stockLengthUnit)) || 20;
  const lapMultiple = clampNonNegative(input.lapMultiple);
  const lapSpliceIn = bar.diameterIn * lapMultiple;
  const lapLenFt = lapSpliceIn / 12;
  const wastePct = clampNonNegative(input.wastePct);

  let barsAlongX: number;
  let barsAlongY: number;
  let barLengthXFt: number;
  let barLengthYFt: number;
  let totalBarsPlaced: number;
  let gridIntersections: number;
  let netSteelFt: number;
  let totalSplices: number;

  if (input.mode === 'slab-grid') {
    const lFt = toFeet(input.length, input.spanUnit);
    const wFt = toFeet(input.width, input.spanUnit);
    const coverFt = toFeet(input.edgeCover, input.edgeCoverUnit);

    const effLFt = Math.max(0, lFt - 2 * coverFt);
    const effWFt = Math.max(0, wFt - 2 * coverFt);
    const spXFt = toFeet(input.spacingX, input.spacingUnit);
    const spYFt = toFeet(input.spacingY, input.spacingUnit);
    const layers = input.doubleMat ? 2 : 1;

    barLengthXFt = effLFt;
    barLengthYFt = effWFt;

    // +1 closing bar per direction so the far edge of the grid gets a bar
    const countXPerLayer =
      effLFt > 0 && spYFt > 0 ? Math.floor((effWFt + 1e-9) / spYFt) + 1 : 0;
    const countYPerLayer =
      effWFt > 0 && spXFt > 0 ? Math.floor((effLFt + 1e-9) / spXFt) + 1 : 0;

    barsAlongX = countXPerLayer * layers;
    barsAlongY = countYPerLayer * layers;
    totalBarsPlaced = barsAlongX + barsAlongY;
    gridIntersections = countXPerLayer * countYPerLayer * layers;

    netSteelFt = barsAlongX * barLengthXFt + barsAlongY * barLengthYFt;
    totalSplices =
      barsAlongX * countSplicesForRun(barLengthXFt, stockLenFt, lapLenFt) +
      barsAlongY * countSplicesForRun(barLengthYFt, stockLenFt, lapLenFt);
  } else {
    const lFt = toFeet(input.length, input.spanUnit);
    const coverFt = toFeet(input.edgeCover, input.edgeCoverUnit);
    const effLFt = Math.max(0, lFt - 2 * coverFt);
    const runs = Math.floor(clampNonNegative(input.continuousRuns));

    barsAlongX = runs;
    barLengthXFt = effLFt;
    let tiesCount = 0;
    let tieSteelFt = 0;

    if (input.includeTies) {
      const tieSpFt = toFeet(input.tieSpacing, input.spacingUnit);
      const tieLenFt = toFeet(input.tieLoopLength, input.tieUnit);
      tiesCount = effLFt > 0 && tieSpFt > 0 ? Math.floor((effLFt + 1e-9) / tieSpFt) + 1 : 0;
      tieSteelFt = tiesCount * tieLenFt;
    }

    barsAlongY = tiesCount;
    barLengthYFt = input.includeTies ? toFeet(input.tieLoopLength, input.tieUnit) : 0;
    totalBarsPlaced = runs + tiesCount;
    gridIntersections = runs * tiesCount;

    netSteelFt = runs * effLFt + tieSteelFt;
    totalSplices = runs * countSplicesForRun(effLFt, stockLenFt, lapLenFt);
  }

  const lapExtraFt = totalSplices * lapLenFt;
  const totalSteelWithLapFt = netSteelFt + lapExtraFt;
  const totalSteelWithWasteFt = totalSteelWithLapFt * (1 + wastePct / 100);
  const stockBarsRequired =
    totalSteelWithWasteFt > 0 ? ceilSafe(totalSteelWithWasteFt / stockLenFt, 1) : 0;

  const weightLb = totalSteelWithWasteFt * bar.weightLbPerFt;
  const weightShortTons = lbToShortTons(weightLb);
  const weightKg = lbToKg(weightLb);
  const weightMetricTonnes = lbToMetricTonnes(weightLb);

  return {
    barsAlongX,
    barsAlongY,
    barLengthXFt: roundClean(barLengthXFt, 3),
    barLengthYFt: roundClean(barLengthYFt, 3),
    totalBarsPlaced,
    gridIntersections,
    netSteelFt: roundClean(netSteelFt, 2),
    lapSpliceLengthIn: roundClean(lapSpliceIn, 2),
    totalSplices,
    lapExtraFt: roundClean(lapExtraFt, 2),
    totalSteelWithLapFt: roundClean(totalSteelWithLapFt, 2),
    totalSteelWithWasteFt: roundClean(totalSteelWithWasteFt, 2),
    stockBarsRequired,
    weightLb: roundClean(weightLb, 1),
    weightShortTons: roundClean(weightShortTons, 3),
    weightKg: roundClean(weightKg, 1),
    weightMetricTonnes: roundClean(weightMetricTonnes, 3),
  };
}
