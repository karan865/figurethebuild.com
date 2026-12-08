import { useEffect, useState } from 'preact/hooks';
import {
  calculateRafter,
  type PitchInputMode,
  type RoofType,
} from '@/lib/engines/rafter-engine.ts';
import {
  convertLength,
  formatFeetToFtIn,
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

interface RafterUiState {
  unitSystem: UnitSystem;
  roofType: RoofType;
  buildingSpan: number;
  spanUnit: LengthUnit;
  ridgeThickness: number;
  ridgeUnit: LengthUnit;
  pitchMode: PitchInputMode;
  pitch12: number;
  pitchDeg: number;
  pitchPct: number;
  knownRise: number;
  riseUnit: LengthUnit;
  overhangHoriz: number;
  overhangUnit: LengthUnit;
  roofLength: number;
  roofLengthUnit: LengthUnit;
  spacing: number;
  spacingUnit: LengthUnit;
  priceInput: string;
}

function getInitialState(): RafterUiState {
  return {
    unitSystem: 'us',
    roofType: 'gable',
    buildingSpan: 24,
    spanUnit: 'ft',
    ridgeThickness: 1.5,
    ridgeUnit: 'in',
    pitchMode: 'pitch12',
    pitch12: 6,
    pitchDeg: 26.57,
    pitchPct: 50,
    knownRise: 6,
    riseUnit: 'ft',
    overhangHoriz: 12,
    overhangUnit: 'in',
    roofLength: 32,
    roofLengthUnit: 'ft',
    spacing: 16,
    spacingUnit: 'in',
    priceInput: '',
  };
}

export function RafterCalculator() {
  const [state, setState] = useState<RafterUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<RafterUiState>(window.location.search);
    if (shared && typeof shared.roofType === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const result = calculateRafter({
    roofType: state.roofType,
    buildingSpan: state.buildingSpan,
    spanUnit: state.spanUnit,
    ridgeThickness: state.ridgeThickness,
    ridgeUnit: state.ridgeUnit,
    pitchMode: state.pitchMode,
    pitch12: state.pitch12,
    pitchDeg: state.pitchDeg,
    pitchPct: state.pitchPct,
    knownRise: state.knownRise,
    riseUnit: state.riseUnit,
    overhangHoriz: state.overhangHoriz,
    overhangUnit: state.overhangUnit,
    roofLength: state.roofLength,
    roofLengthUnit: state.roofLengthUnit,
    spacing: state.spacing,
    spacingUnit: state.spacingUnit,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const smallTarget: LengthUnit = nextSys === 'us' ? 'in' : 'mm';

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      buildingSpan: convertLength(prev.buildingSpan, prev.spanUnit, lenTarget, 3),
      spanUnit: lenTarget,
      ridgeThickness: convertLength(prev.ridgeThickness, prev.ridgeUnit, smallTarget, 1),
      ridgeUnit: smallTarget,
      knownRise: convertLength(prev.knownRise, prev.riseUnit, lenTarget, 3),
      riseUnit: lenTarget,
      overhangHoriz: convertLength(prev.overhangHoriz, prev.overhangUnit, smallTarget, 1),
      overhangUnit: smallTarget,
      roofLength: convertLength(prev.roofLength, prev.roofLengthUnit, lenTarget, 3),
      roofLengthUnit: lenTarget,
      spacing: convertLength(prev.spacing, prev.spacingUnit, smallTarget, 1),
      spacingUnit: smallTarget,
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const isMetric = state.unitSystem === 'metric';
  const totalMeters = result.totalCutLengthFt * 0.3048;
  const effRunM = result.effectiveRunFt * 0.3048;
  const totalRiseM = result.totalRiseFt * 0.3048;
  const mainDiagM = result.mainDiagonalFt * 0.3048;
  const tailM = result.overhangDiagonalFt * 0.3048;

  const primaryStr = isMetric
    ? `${formatNum(totalMeters, 3)} m`
    : formatFeetToFtIn(result.totalCutLengthFt);

  const sublineStr = isMetric
    ? `${formatNum(mainDiagM, 3)} m main + ${formatNum(tailM, 2)} m tail · ${formatNum(result.totalCutLengthFt, 2)} ft · Plumb ${formatNum(result.plumbCutDeg, 1)}°`
    : `${formatNum(result.totalCutLengthFt, 3)} ft total (${formatNum(result.mainDiagonalFt, 3)} ft main + ${formatNum(result.overhangDiagonalFt, 2)} ft tail)`;

  const stockBuyLabel = result.stockBuyLengthFt
    ? isMetric
      ? `${formatNum(result.stockBuyLengthFt * 0.3048, 2)} m (${result.stockBuyLengthFt} ft stock)`
      : `${result.stockBuyLengthFt} ft`
    : isMetric
      ? '> 7.32 m (special order)'
      : '> 24 ft (special order)';

  const summaryText = [
    `Common Rafter Takeoff (${state.roofType === 'gable' ? 'Gable w/ ridge deduction' : 'Shed'})`,
    `Effective Run: ${isMetric ? `${formatNum(effRunM, 3)} m (${formatNum(result.effectiveRunFt, 3)} ft)` : `${formatNum(result.effectiveRunFt, 4)} ft`} | Rise: ${isMetric ? `${formatNum(totalRiseM, 3)} m (${formatNum(result.totalRiseFt, 3)} ft)` : `${formatNum(result.totalRiseFt, 4)} ft`}`,
    `Pitch: ${formatNum(result.pitch12, 2)}/12 (${formatNum(result.pitchDeg, 2)}° · ${formatNum(result.pitchPct, 1)}%)`,
    `Total Cut Length (incl. overhang): ${isMetric ? `${formatNum(totalMeters, 3)} m (${formatNum(result.totalCutLengthFt, 3)} ft)` : `${formatNum(result.totalCutLengthFt, 3)} ft (${formatFeetToFtIn(result.totalCutLengthFt)})`}`,
    `Stock Buy Length: ${stockBuyLabel} | Total Rafters: ${result.rafterCount}`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: 'gable', label: 'Gable Roof' },
            { id: 'shed', label: 'Shed / Lean-To' },
          ]}
          value={state.roofType}
          onChange={(roofType) => setState((prev) => ({ ...prev, roofType }))}
          ariaLabel="Roof geometry type"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
        <DimensionRow
          id="rf-span"
          label={state.roofType === 'gable' ? 'Total Building Span' : 'Horizontal Wall Span'}
          value={String(state.buildingSpan)}
          unit={state.spanUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, buildingSpan: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, spanUnit: u, buildingSpan: parseNum(v, 0) }))
          }
        />

        {state.roofType === 'gable' && (
          <DimensionRow
            id="rf-ridge"
            label="Ridge Board Thickness"
            hint="Deducts half"
            value={String(state.ridgeThickness)}
            unit={state.ridgeUnit}
            units={lenUnits}
            onValueChange={(v) =>
              setState((prev) => ({ ...prev, ridgeThickness: parseNum(v, 0) }))
            }
            onUnitChange={(u, v) =>
              setState((prev) => ({ ...prev, ridgeUnit: u, ridgeThickness: parseNum(v, 0) }))
            }
          />
        )}

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="rf-pmode">
            <span>Pitch Input Method</span>
          </label>
          <select
            id="rf-pmode"
            value={state.pitchMode}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                pitchMode: (e.target as HTMLSelectElement).value as PitchInputMode,
              }))
            }
            class={styles.fullSelect}
          >
            <option value="pitch12">Rise over 12 (e.g., 6/12)</option>
            <option value="degrees">Degrees (°)</option>
            <option value="percent">Slope (%)</option>
            <option value="rise">Known Vertical Rise</option>
          </select>
        </div>

        {state.pitchMode === 'pitch12' && (
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="rf-p12">
              <span>Roof Pitch (X / 12)</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="rf-p12"
                type="number"
                min="0"
                max="36"
                step="any"
                value={state.pitch12}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    pitch12: parseNum((e.target as HTMLInputElement).value, 0),
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>/ 12</span>
            </div>
          </div>
        )}

        {state.pitchMode === 'degrees' && (
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="rf-pdeg">
              <span>Slope Angle (Degrees)</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="rf-pdeg"
                type="number"
                min="0"
                max="80"
                step="any"
                value={state.pitchDeg}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    pitchDeg: parseNum((e.target as HTMLInputElement).value, 0),
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>deg</span>
            </div>
          </div>
        )}

        {state.pitchMode === 'percent' && (
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="rf-ppct">
              <span>Roof Slope (%)</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="rf-ppct"
                type="number"
                min="0"
                step="1"
                value={state.pitchPct}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    pitchPct: parseNum((e.target as HTMLInputElement).value, 0),
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>%</span>
            </div>
          </div>
        )}

        {state.pitchMode === 'rise' && (
          <DimensionRow
            id="rf-prise"
            label="Total Rise"
            value={String(state.knownRise)}
            unit={state.riseUnit}
            units={lenUnits}
            onValueChange={(v) => setState((prev) => ({ ...prev, knownRise: parseNum(v, 0) }))}
            onUnitChange={(u, v) =>
              setState((prev) => ({ ...prev, riseUnit: u, knownRise: parseNum(v, 0) }))
            }
          />
        )}

        <DimensionRow
          id="rf-oh"
          label="Horizontal Eave Overhang"
          value={String(state.overhangHoriz)}
          unit={state.overhangUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, overhangHoriz: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, overhangUnit: u, overhangHoriz: parseNum(v, 0) }))
          }
        />

        <DimensionRow
          id="rf-rlen"
          label="Building / Ridge Length"
          value={String(state.roofLength)}
          unit={state.roofLengthUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, roofLength: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, roofLengthUnit: u, roofLength: parseNum(v, 0) }))
          }
        />

        <DimensionRow
          id="rf-sp"
          label="Rafter Spacing (OC)"
          value={String(state.spacing)}
          unit={state.spacingUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, spacing: parseNum(v, 16) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, spacingUnit: u, spacing: parseNum(v, 16) }))
          }
        />
      </div>

      <CostOptionalBox
        id="rf-price"
        label="Supplier Price per Stock Rafter Board"
        unitLabel="/ board"
        quantity={result.rafterCount}
        quantityUnitLabel="boards"
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Rafter Framing Triangle"
        scaleNote={
          isMetric
            ? `Run ${formatNum(effRunM, 2)} m · Rise ${formatNum(totalRiseM, 2)} m · ${formatNum(result.pitch12, 2)}/12`
            : `Run ${formatNum(result.effectiveRunFt, 2)} ft · Rise ${formatNum(result.totalRiseFt, 2)} ft · ${formatNum(result.pitch12, 2)}/12`
        }
      >
        <svg viewBox="0 0 360 140" width="100%" height="134" role="img" aria-label="Rafter triangle with plumb cut, seat cut, and overhang">
          <line x1="56" y1="104" x2="265" y2="104" stroke="var(--border-strong)" stroke-width="2" />
          <line x1="265" y1="104" x2="265" y2="28" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4 3" />
          <line x1="30" y1="113" x2="265" y2="28" stroke="var(--amber)" stroke-width="3.2" stroke-linecap="round" />
          <rect x="265" y="25" width="8" height="24" fill="var(--primary)" />
          <text x="165" y="122" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            Run {isMetric ? `${formatNum(effRunM, 2)} m` : `${formatNum(result.effectiveRunFt, 2)} ft`} (+ tail)
          </text>
          <text x="278" y="68" fill="var(--primary)" font-size="10.5" font-family="var(--font-mono)">
            Rise {isMetric ? `${formatNum(totalRiseM, 2)} m` : `${formatNum(result.totalRiseFt, 2)} ft`}
          </text>
          <text x="115" y="60" fill="var(--amber)" font-size="10.5" font-family="var(--font-mono)" transform="rotate(-20 115 60)">
            Cut {isMetric ? `${formatNum(totalMeters, 2)} m` : `${formatNum(result.totalCutLengthFt, 2)} ft`}
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow="Total Common Rafter Length"
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          {
            label: 'Stock Buy Length',
            value: stockBuyLabel,
          },
          { label: 'Total Rafters', value: `${result.rafterCount} pcs` },
          { label: 'Plumb / Seat Cut', value: `${formatNum(result.plumbCutDeg, 1)}° / ${formatNum(result.seatCutDeg, 1)}°` },
          { label: 'Pitch & Factor', value: `${formatNum(result.pitch12, 1)}/12 (${formatNum(result.slopeFactor, 3)}×)` },
        ]}
        stepProof={
          isMetric
            ? `Effective run ${formatNum(effRunM, 3)} m, rise ${formatNum(totalRiseM, 3)} m → main diagonal ${formatNum(mainDiagM, 3)} m`
            : `Effective run ${formatNum(result.effectiveRunFt, 4)} ft, rise ${formatNum(result.totalRiseFt, 4)} ft → main diagonal ${formatNum(result.mainDiagonalFt, 4)} ft`
        }
        disclaimer={
          result.exceedsStandard24Ft
            ? 'Cut length is longer than 24 ft, the longest stock length this tool lists; ask your yard about longer lumber, engineered rafters or trusses. Geometry only: rafter size and grade come from your local code’s span tables or an engineer.'
            : 'Geometry calculator only. Rafter size (2×6, 2×8, 2×10…), species, grade and birdsmouth depth depend on snow and dead loads and your local code’s rafter span tables.'
        }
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
      mobileSummaryLabel="Rafter Cut Length"
      mobileSummaryValue={`${primaryStr} · ${result.rafterCount} pcs`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
