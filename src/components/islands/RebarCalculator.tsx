import { useEffect, useState } from 'preact/hooks';
import {
  calculateRebar,
  getRebarSize,
  REBAR_SIZES,
  type RebarMode,
} from '@/lib/engines/rebar-engine.ts';
import {
  convertLength,
  formatNum,
  parseNum,
  type LengthUnit,
  type UnitSystem,
} from '@/lib/units.ts';
import { decodeSpecState } from '@/lib/url-state.ts';
import { BlueprintCanvas } from './shared/BlueprintCanvas.tsx';
import { CalcShell } from './shared/CalcShell.tsx';
import { CostOptionalBox } from './shared/CostOptionalBox.tsx';
import { DimensionRow } from './shared/DimensionRow.tsx';
import { ResultHeroCard } from './shared/ResultHeroCard.tsx';
import { ShapeTabs } from './shared/ShapeTabs.tsx';
import { ShareSpecActions } from './shared/ShareSpecActions.tsx';
import { UnitSwitch } from './shared/UnitSwitch.tsx';
import styles from './shared/calc-ui.module.css';

interface RebarUiState {
  unitSystem: UnitSystem;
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
  continuousRuns: number;
  includeTies: boolean;
  tieSpacing: number;
  tieLoopLength: number;
  tieUnit: LengthUnit;
  barSizeId: string;
  stockLength: number;
  stockLengthUnit: LengthUnit;
  lapMultiple: string;
  wastePct: number;
  priceInput: string;
}

function getInitialState(): RebarUiState {
  return {
    unitSystem: 'us',
    mode: 'slab-grid',
    length: 20,
    width: 20,
    spanUnit: 'ft',
    edgeCover: 3,
    edgeCoverUnit: 'in',
    spacingX: 18,
    spacingY: 18,
    spacingUnit: 'in',
    doubleMat: false,
    continuousRuns: 4,
    includeTies: true,
    tieSpacing: 16,
    tieLoopLength: 48,
    tieUnit: 'in',
    barSizeId: 'us-4',
    stockLength: 20,
    stockLengthUnit: 'ft',
    lapMultiple: '40',
    wastePct: 5,
    priceInput: '',
  };
}

export function RebarCalculator() {
  const [state, setState] = useState<RebarUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<RebarUiState>(window.location.search);
    if (shared && typeof shared.mode === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const result = calculateRebar({
    mode: state.mode,
    length: state.length,
    width: state.width,
    spanUnit: state.spanUnit,
    edgeCover: state.edgeCover,
    edgeCoverUnit: state.edgeCoverUnit,
    spacingX: state.spacingX,
    spacingY: state.spacingY,
    spacingUnit: state.spacingUnit,
    doubleMat: state.doubleMat,
    continuousRuns: state.continuousRuns,
    includeTies: state.includeTies,
    tieSpacing: state.tieSpacing,
    tieLoopLength: state.tieLoopLength,
    tieUnit: state.tieUnit,
    barSizeId: state.barSizeId,
    stockLength: state.stockLength,
    stockLengthUnit: state.stockLengthUnit,
    lapMultiple: parseNum(state.lapMultiple, 40),
    wastePct: state.wastePct,
  });

  const barSpec = getRebarSize(state.barSizeId);

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const spanTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const smallTarget: LengthUnit = nextSys === 'us' ? 'in' : 'mm';

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      length: convertLength(prev.length, prev.spanUnit, spanTarget, 3),
      width: convertLength(prev.width, prev.spanUnit, spanTarget, 3),
      spanUnit: spanTarget,
      edgeCover: convertLength(prev.edgeCover, prev.edgeCoverUnit, smallTarget, 1),
      edgeCoverUnit: smallTarget,
      spacingX: convertLength(prev.spacingX, prev.spacingUnit, smallTarget, 1),
      spacingY: convertLength(prev.spacingY, prev.spacingUnit, smallTarget, 1),
      tieSpacing: convertLength(prev.tieSpacing, prev.spacingUnit, smallTarget, 1),
      spacingUnit: smallTarget,
      tieLoopLength: convertLength(prev.tieLoopLength, prev.tieUnit, smallTarget, 1),
      tieUnit: smallTarget,
      stockLength: convertLength(prev.stockLength, prev.stockLengthUnit, spanTarget, 2),
      stockLengthUnit: spanTarget,
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const primaryStr = `${result.stockBarsRequired} stock bars`;
  const sublineStr = `${formatNum(result.weightLb, 1)} lb (${formatNum(result.weightKg, 1)} kg) · ${formatNum(result.totalSteelWithWasteFt, 1)} total ft`;

  const summaryText = [
    `Rebar Takeoff (${barSpec.label}, ${state.mode})`,
    `Bars Placed: ${result.barsAlongX} + ${result.barsAlongY} = ${result.totalBarsPlaced} bars (includes +1 closing bar)`,
    `Net Steel: ${formatNum(result.netSteelFt, 1)} ft + ${result.totalSplices} laps (${formatNum(result.lapExtraFt, 1)} ft @ ${state.lapMultiple}d)`,
    `Order (${state.stockLength} ${state.stockLengthUnit} stock, +${state.wastePct}%): ${result.stockBarsRequired} bars`,
    `Total Weight: ${formatNum(result.weightLb, 1)} lb (${formatNum(result.weightKg, 1)} kg)`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: 'slab-grid', label: 'Slab Grid' },
            { id: 'footing', label: 'Continuous Footing' },
          ]}
          value={state.mode}
          onChange={(mode) => setState((prev) => ({ ...prev, mode }))}
          ariaLabel="Rebar layout mode"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
        <DimensionRow
          id="rb-len"
          label={state.mode === 'slab-grid' ? 'Slab Length' : 'Footing Length'}
          value={String(state.length)}
          unit={state.spanUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, length: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, spanUnit: u, length: parseNum(v, 0) }))
          }
        />

        {state.mode === 'slab-grid' ? (
          <DimensionRow
            id="rb-wid"
            label="Slab Width"
            value={String(state.width)}
            unit={state.spanUnit}
            units={lenUnits}
            onValueChange={(v) => setState((prev) => ({ ...prev, width: parseNum(v, 0) }))}
            onUnitChange={(u, v) =>
              setState((prev) => ({ ...prev, spanUnit: u, width: parseNum(v, 0) }))
            }
          />
        ) : (
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="rb-runs">
              <span>Longitudinal Bars</span>
            </label>
            <input
              id="rb-runs"
              type="number"
              min="1"
              step="1"
              value={state.continuousRuns}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  continuousRuns: parseNum((e.target as HTMLInputElement).value, 2),
                }))
              }
              class={styles.numInput}
              style="border: 1px solid var(--border-strong); border-radius: 6px;"
            />
          </div>
        )}

        <DimensionRow
          id="rb-cover"
          label="Edge Cover Deduction (per side)"
          value={String(state.edgeCover)}
          unit={state.edgeCoverUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, edgeCover: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, edgeCoverUnit: u, edgeCover: parseNum(v, 0) }))
          }
        />

        {state.mode === 'slab-grid' ? (
          <>
            <DimensionRow
              id="rb-spx"
              label="Bar Spacing (Along Length)"
              value={String(state.spacingX)}
              unit={state.spacingUnit}
              units={lenUnits}
              onValueChange={(v) => setState((prev) => ({ ...prev, spacingX: parseNum(v, 0) }))}
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, spacingUnit: u, spacingX: parseNum(v, 0) }))
              }
            />
            <DimensionRow
              id="rb-spy"
              label="Bar Spacing (Across Width)"
              value={String(state.spacingY)}
              unit={state.spacingUnit}
              units={lenUnits}
              onValueChange={(v) => setState((prev) => ({ ...prev, spacingY: parseNum(v, 0) }))}
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, spacingUnit: u, spacingY: parseNum(v, 0) }))
              }
            />
            <div class={styles.fieldRow}>
              <span class={styles.fieldLabel}>
                <span>Reinforcement Layers</span>
              </span>
              <div class={styles.chipRow}>
                <button
                  type="button"
                  class={`${styles.chipBtn} ${!state.doubleMat ? styles.chipBtnActive : ''}`}
                  onClick={() => setState((prev) => ({ ...prev, doubleMat: false }))}
                >
                  Single Mat
                </button>
                <button
                  type="button"
                  class={`${styles.chipBtn} ${state.doubleMat ? styles.chipBtnActive : ''}`}
                  onClick={() => setState((prev) => ({ ...prev, doubleMat: true }))}
                >
                  Double Mat (2×)
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <DimensionRow
              id="rb-tiesp"
              label="Transverse Tie Spacing"
              value={String(state.tieSpacing)}
              unit={state.spacingUnit}
              units={lenUnits}
              onValueChange={(v) => setState((prev) => ({ ...prev, tieSpacing: parseNum(v, 0) }))}
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, spacingUnit: u, tieSpacing: parseNum(v, 0) }))
              }
            />
            <DimensionRow
              id="rb-tielen"
              label="Stirrup / Tie Cut Length"
              value={String(state.tieLoopLength)}
              unit={state.tieUnit}
              units={lenUnits}
              onValueChange={(v) =>
                setState((prev) => ({ ...prev, tieLoopLength: parseNum(v, 0) }))
              }
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, tieUnit: u, tieLoopLength: parseNum(v, 0) }))
              }
            />
          </>
        )}

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="rb-size">
            <span>Bar Designation (ASTM / Metric)</span>
          </label>
          <select
            id="rb-size"
            value={state.barSizeId}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                barSizeId: (e.target as HTMLSelectElement).value,
              }))
            }
            class={styles.fullSelect}
          >
            <optgroup label="US ASTM Bars (#3–#8)">
              {REBAR_SIZES.filter((b) => b.standard === 'astm').map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} — {b.weightLbPerFt} lb/ft
                </option>
              ))}
            </optgroup>
            <optgroup label="Metric Bars (mm)">
              {REBAR_SIZES.filter((b) => b.standard === 'metric').map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} — {b.weightKgPerM} kg/m
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <DimensionRow
          id="rb-stock"
          label="Stock Bar Length"
          value={String(state.stockLength)}
          unit={state.stockLengthUnit}
          units={['ft', 'm']}
          onValueChange={(v) => setState((prev) => ({ ...prev, stockLength: parseNum(v, 20) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, stockLengthUnit: u, stockLength: parseNum(v, 20) }))
          }
        />

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="rb-lap">
            <span>Lap Splice Multiple (Editable)</span>
            <span class={styles.fieldHint}>= {formatNum(result.lapSpliceLengthIn, 1)} in</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="rb-lap"
              type="number"
              min="0"
              max="80"
              step="1"
              value={state.lapMultiple}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  lapMultiple: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>× Ø</span>
          </div>
        </div>

        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Cut / Drop Waste %</span>
          </span>
          <div class={styles.chipRow}>
            {[0, 5, 10].map((pct) => (
              <button
                key={pct}
                type="button"
                class={`${styles.chipBtn} ${state.wastePct === pct ? styles.chipBtnActive : ''}`}
                onClick={() => setState((prev) => ({ ...prev, wastePct: pct }))}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <CostOptionalBox
        id="rb-price"
        label="Supplier Price per Stock Bar"
        unitLabel="/ bar"
        quantity={result.stockBarsRequired}
        quantityUnitLabel="bars"
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title={`Rebar Mat Schematic (+1 Closing Bar)`}
        scaleNote={`${result.barsAlongX} X-bars × ${result.barsAlongY} Y-bars · ${result.totalSplices} splice(s)`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Rebar mat grid with concrete edge cover">
          <rect x="44" y="18" width="272" height="84" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2" />
          <rect x="56" y="28" width="248" height="64" fill="none" stroke="var(--amber)" stroke-width="1" stroke-dasharray="3 2" />
          {[32, 46, 60, 74, 88].map((y) => (
            <line key={`h-${y}`} x1="56" y1={y} x2="304" y2={y} stroke="var(--primary)" stroke-width="1.6" />
          ))}
          {[62, 102, 142, 182, 222, 262, 298].map((x) => (
            <line key={`v-${x}`} x1={x} y1="28" x2={x} y2="92" stroke="var(--primary)" stroke-width="1.6" />
          ))}
          <text x="180" y="118" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            Cover {state.edgeCover} {state.edgeCoverUnit} · {result.gridIntersections} tie intersections
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`${barSpec.label} Stock Bars`}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          { label: 'Grid Bars Placed', value: `${result.totalBarsPlaced} pcs` },
          { label: 'Lap Splice Add', value: `${result.totalSplices} (${formatNum(result.lapExtraFt, 1)} ft)` },
          { label: 'Tie Intersections', value: `${result.gridIntersections}` },
          { label: 'Metric Mass', value: `${formatNum(result.weightKg, 1)} kg` },
        ]}
        stepProof={`${result.barsAlongX} bars @ ${formatNum(result.barLengthXFt, 2)} ft + ${result.barsAlongY} bars @ ${formatNum(result.barLengthYFt, 2)} ft = ${formatNum(result.netSteelFt, 1)} ft net`}
        disclaimer="Lap splice length (40d illustration), cover depth, and bar size must follow your structural engineer's drawings."
        actions={
          <ShareSpecActions
            summaryText={summaryText}
            stateToShare={state}
            onReset={() => setState(getInitialState())}
          />
        }
      />
    </div>
  );

  return (
    <CalcShell
      mobileSummaryLabel="Rebar Order"
      mobileSummaryValue={`${primaryStr} · ${formatNum(result.weightLb, 0)} lb`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
