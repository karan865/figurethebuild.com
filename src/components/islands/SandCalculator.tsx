import { useEffect, useState } from 'preact/hooks';
import {
  calculateSand,
  POLYMERIC_TIERS,
  SAND_DENSITIES_PCF,
  type PolymericJointTier,
  type SandMode,
  type SandMoisture,
  type SandShape,
} from '@/lib/engines/sand-engine.ts';
import {
  convertLength,
  formatNum,
  kgPerCuMToLbPerCuFt,
  lbPerCuFtToKgPerCuM,
  parseNum,
  roundClean,
  SQFT_PER_SQM,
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

interface SandUiState {
  unitSystem: UnitSystem;
  mode: SandMode;
  shape: SandShape;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  depth: number;
  depthUnit: LengthUnit;
  wastePct: number;
  moisture: SandMoisture;
  densityInput: string;
  patioArea: number;
  patioAreaUnit: 'sqFt' | 'sqM';
  polyTier: PolymericJointTier;
  sqFtPerBagInput: string;
  priceInput: string;
}

function getInitialState(): SandUiState {
  return {
    unitSystem: 'us',
    mode: 'general',
    shape: 'rectangle',
    length: 8,
    lengthUnit: 'ft',
    width: 8,
    widthUnit: 'ft',
    diameter: 8,
    diameterUnit: 'ft',
    depth: 6,
    depthUnit: 'in',
    wastePct: 5,
    moisture: 'dry',
    densityInput: '100',
    patioArea: 250,
    patioAreaUnit: 'sqFt',
    polyTier: 'narrow-regular',
    sqFtPerBagInput: '85',
    priceInput: '',
  };
}

export function SandCalculator() {
  const [state, setState] = useState<SandUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<SandUiState>(window.location.search);
    if (shared && typeof shared.mode === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const densityPcf =
    state.unitSystem === 'us'
      ? parseNum(state.densityInput, 100)
      : kgPerCuMToLbPerCuFt(parseNum(state.densityInput, 1601.8));

  const result = calculateSand({
    mode: state.mode,
    shape: state.shape,
    length: state.length,
    lengthUnit: state.lengthUnit,
    width: state.width,
    widthUnit: state.widthUnit,
    diameter: state.diameter,
    diameterUnit: state.diameterUnit,
    depth: state.depth,
    depthUnit: state.depthUnit,
    wastePct: state.wastePct,
    densityLbPerCuFt: densityPcf,
    patioArea: state.patioArea,
    patioAreaUnit: state.patioAreaUnit,
    sqFtPerPolyBag: parseNum(state.sqFtPerBagInput, 85),
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const depTarget: LengthUnit = nextSys === 'us' ? 'in' : 'mm';
    const curDens = parseNum(state.densityInput, nextSys === 'metric' ? 100 : 1601.8);
    const nextDens =
      nextSys === 'metric'
        ? roundClean(lbPerCuFtToKgPerCuM(curDens), 1)
        : roundClean(kgPerCuMToLbPerCuFt(curDens), 1);

    const nextArea =
      nextSys === 'metric' && state.patioAreaUnit === 'sqFt'
        ? roundClean(state.patioArea / SQFT_PER_SQM, 2)
        : nextSys === 'us' && state.patioAreaUnit === 'sqM'
          ? roundClean(state.patioArea * SQFT_PER_SQM, 1)
          : state.patioArea;

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      length: convertLength(prev.length, prev.lengthUnit, lenTarget, 3),
      lengthUnit: lenTarget,
      width: convertLength(prev.width, prev.widthUnit, lenTarget, 3),
      widthUnit: lenTarget,
      diameter: convertLength(prev.diameter, prev.diameterUnit, lenTarget, 3),
      diameterUnit: lenTarget,
      depth: convertLength(prev.depth, prev.depthUnit, depTarget, 1),
      depthUnit: depTarget,
      densityInput: String(nextDens),
      patioArea: nextArea,
      patioAreaUnit: nextSys === 'metric' ? 'sqM' : 'sqFt',
    }));
  }

  function handleModeChange(mode: SandMode) {
    setState((prev) => ({
      ...prev,
      mode,
      depth: mode === 'paver-bedding' ? (prev.unitSystem === 'us' ? 1 : 25) : prev.depth,
      depthUnit: mode === 'paver-bedding' ? (prev.unitSystem === 'us' ? 'in' : 'mm') : prev.depthUnit,
    }));
  }

  function handleMoistureChange(moisture: SandMoisture) {
    const pcf = SAND_DENSITIES_PCF[moisture].pcf;
    const val = state.unitSystem === 'us' ? pcf : roundClean(lbPerCuFtToKgPerCuM(pcf), 1);
    setState((prev) => ({ ...prev, moisture, densityInput: String(val) }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const primaryStr =
    state.mode === 'polymeric-joint'
      ? `${result.polymericBags50Lb} × 50 lb bags`
      : state.unitSystem === 'us'
        ? `${formatNum(result.shortTons, 2)} tons`
        : `${formatNum(result.metricTonnes, 2)} tonnes`;

  const sublineStr =
    state.mode === 'polymeric-joint'
      ? `Area ${formatNum(result.areaSqFt, 1)} ft² @ ${state.sqFtPerBagInput} ft²/bag (+${state.wastePct}% waste)`
      : `${formatNum(result.totalCuYd, 2)} yd³ (${formatNum(result.totalCuM, 2)} m³) · ${result.bags50Lb} × 50 lb bags`;

  const summaryText = [
    `Sand Estimate (${state.mode})`,
    state.mode === 'polymeric-joint'
      ? `Polymeric Joint Sand: ${result.polymericBags50Lb} × 50 lb bags for ${formatNum(result.areaSqFt, 1)} ft²`
      : `Volume: ${formatNum(result.totalCuYd, 2)} yd³ | Weight: ${formatNum(result.shortTons, 2)} tons | 50 lb Bags: ${result.bags50Lb}`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: 'general', label: 'Sandbox / General' },
            { id: 'paver-bedding', label: '1" Paver Bedding' },
            { id: 'polymeric-joint', label: 'Polymeric Joints' },
          ]}
          value={state.mode}
          onChange={handleModeChange}
          ariaLabel="Sand application mode"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      {state.mode !== 'polymeric-joint' ? (
        <>
          {state.mode === 'general' && (
            <div class={styles.chipRow} style="margin-bottom: 0.85rem;">
              <span class={styles.fieldHint}>Sandbox Presets:</span>
              {[4, 6, 8].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  class={styles.smallBtn}
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      shape: 'rectangle',
                      length: prev.unitSystem === 'us' ? sz : roundClean(sz * 0.3048, 2),
                      width: prev.unitSystem === 'us' ? sz : roundClean(sz * 0.3048, 2),
                      lengthUnit: prev.unitSystem === 'us' ? 'ft' : 'm',
                      widthUnit: prev.unitSystem === 'us' ? 'ft' : 'm',
                    }))
                  }
                >
                  {sz}×{sz} ft
                </button>
              ))}
            </div>
          )}

          <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="sand-shape">
                <span>Shape</span>
              </label>
              <select
                id="sand-shape"
                value={state.shape}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    shape: (e.target as HTMLSelectElement).value as SandShape,
                  }))
                }
                class={styles.fullSelect}
              >
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
                <option value="triangle">Triangle</option>
              </select>
            </div>

            {state.shape === 'circle' ? (
              <DimensionRow
                id="sand-dia"
                label="Diameter"
                value={String(state.diameter)}
                unit={state.diameterUnit}
                units={lenUnits}
                onValueChange={(v) => setState((prev) => ({ ...prev, diameter: parseNum(v, 0) }))}
                onUnitChange={(u, v) =>
                  setState((prev) => ({ ...prev, diameterUnit: u, diameter: parseNum(v, 0) }))
                }
              />
            ) : (
              <>
                <DimensionRow
                  id="sand-len"
                  label={state.shape === 'triangle' ? 'Base' : 'Length'}
                  value={String(state.length)}
                  unit={state.lengthUnit}
                  units={lenUnits}
                  onValueChange={(v) => setState((prev) => ({ ...prev, length: parseNum(v, 0) }))}
                  onUnitChange={(u, v) =>
                    setState((prev) => ({ ...prev, lengthUnit: u, length: parseNum(v, 0) }))
                  }
                />
                <DimensionRow
                  id="sand-wid"
                  label={state.shape === 'triangle' ? 'Height' : 'Width'}
                  value={String(state.width)}
                  unit={state.widthUnit}
                  units={lenUnits}
                  onValueChange={(v) => setState((prev) => ({ ...prev, width: parseNum(v, 0) }))}
                  onUnitChange={(u, v) =>
                    setState((prev) => ({ ...prev, widthUnit: u, width: parseNum(v, 0) }))
                  }
                />
              </>
            )}

            <DimensionRow
              id="sand-dep"
              label={
                state.mode === 'paver-bedding'
                  ? 'Bedding Depth (1" default)'
                  : 'Sand Depth'
              }
              value={String(state.depth)}
              unit={state.depthUnit}
              units={lenUnits}
              onValueChange={(v) => setState((prev) => ({ ...prev, depth: parseNum(v, 0) }))}
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, depthUnit: u, depth: parseNum(v, 0) }))
              }
            />

            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="sand-moist">
                <span>Sand Condition</span>
              </label>
              <select
                id="sand-moist"
                value={state.moisture}
                onChange={(e) =>
                  handleMoistureChange((e.target as HTMLSelectElement).value as SandMoisture)
                }
                class={styles.fullSelect}
              >
                {Object.entries(SAND_DENSITIES_PCF).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="sand-dens">
                <span>Unit Weight (Editable)</span>
              </label>
              <div class={styles.inputGroup}>
                <input
                  id="sand-dens"
                  type="number"
                  min="60"
                  step="any"
                  value={state.densityInput}
                  onInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      moisture: 'custom',
                      densityInput: (e.target as HTMLInputElement).value,
                    }))
                  }
                  class={styles.numInput}
                />
                <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'lb/ft³' : 'kg/m³'}</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="poly-area">
              <span>Patio / Paver Area</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="poly-area"
                type="number"
                min="0"
                step="any"
                value={state.patioArea}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    patioArea: parseNum((e.target as HTMLInputElement).value, 0),
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>{state.patioAreaUnit === 'sqFt' ? 'ft²' : 'm²'}</span>
            </div>
          </div>

          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="poly-tier">
              <span>Joint Width Preset (QUIKRETE PowerLoc)</span>
            </label>
            <select
              id="poly-tier"
              value={state.polyTier}
              onChange={(e) => {
                const next = (e.target as HTMLSelectElement).value as PolymericJointTier;
                setState((prev) => ({
                  ...prev,
                  polyTier: next,
                  sqFtPerBagInput: String(POLYMERIC_TIERS[next].defaultSqFtPer50LbBag),
                }));
              }}
              class={styles.fullSelect}
            >
              {Object.entries(POLYMERIC_TIERS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="poly-rate">
              <span>Coverage per 50 lb Bag (check label)</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="poly-rate"
                type="number"
                min="5"
                step="1"
                value={state.sqFtPerBagInput}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    polyTier: 'custom',
                    sqFtPerBagInput: (e.target as HTMLInputElement).value,
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>ft² / bag</span>
            </div>
          </div>
        </div>
      )}

      <div class={styles.fieldRow} style="margin-top: 0.9rem;">
        <span class={styles.fieldLabel}>
          <span>Waste Allowance %</span>
        </span>
        <div class={styles.chipRow}>
          {[0, 5, 10, 15].map((pct) => (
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

      <CostOptionalBox
        id="sand-price"
        label={
          state.mode === 'polymeric-joint'
            ? 'Local Price per 50 lb Polymeric Bag'
            : state.unitSystem === 'us'
              ? 'Local Bulk Price per Short Ton'
              : 'Local Bulk Price per Metric Tonne'
        }
        unitLabel={
          state.mode === 'polymeric-joint'
            ? '/ bag'
            : state.unitSystem === 'us'
              ? '/ ton'
              : '/ tonne'
        }
        quantity={
          state.mode === 'polymeric-joint'
            ? result.polymericBags50Lb
            : state.unitSystem === 'us'
              ? result.shortTons
              : result.metricTonnes
        }
        quantityUnitLabel={
          state.mode === 'polymeric-joint'
            ? 'bags'
            : state.unitSystem === 'us'
              ? 'tons'
              : 'tonnes'
        }
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title={
          state.mode === 'polymeric-joint'
            ? 'Paver Joint Sweeping Plan'
            : 'Sand Layer Section'
        }
        scaleNote={
          state.mode === 'polymeric-joint'
            ? `${formatNum(result.areaSqFt, 0)} ft² @ ${state.sqFtPerBagInput} ft²/bag`
            : `${state.depth} ${state.depthUnit} depth`
        }
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Sand or paver joint diagram">
          {state.mode === 'polymeric-joint' ? (
            <g>
              <rect x="60" y="22" width="76" height="36" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <rect x="142" y="22" width="76" height="36" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <rect x="224" y="22" width="76" height="36" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <rect x="100" y="64" width="76" height="36" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <rect x="182" y="64" width="76" height="36" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <line x1="139" y1="22" x2="139" y2="58" stroke="var(--amber)" stroke-width="3" />
              <text x="180" y="120" text-anchor="middle" fill="var(--amber)" font-size="10.5" font-family="var(--font-mono)">
                Joint Sand Only — Check bag coverage label ({state.sqFtPerBagInput} ft²/50 lb)
              </text>
            </g>
          ) : (
            <g>
              <rect x="40" y="34" width="280" height="34" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2" />
              <rect x="40" y="68" width="280" height="28" fill="var(--surface-muted)" stroke="var(--border-strong)" />
              <text x="180" y="55" text-anchor="middle" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">
                Sand Layer: {state.depth} {state.depthUnit} ({SAND_DENSITIES_PCF[state.moisture].label})
              </text>
              <text x="180" y="86" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">
                Compacted Base / Subgrade
              </text>
            </g>
          )}
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={state.mode === 'polymeric-joint' ? 'Polymeric Sand Bags' : 'Sand Quantity & Weight'}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          { label: 'Total Weight (lb)', value: `${formatNum(result.weightLb, 0)} lb` },
          { label: 'Total Weight (kg)', value: `${formatNum(result.weightKg, 0)} kg` },
          { label: '50 lb Bags', value: `${result.bags50Lb} bags` },
          {
            label: 'Volume (yd³)',
            value: state.mode === 'polymeric-joint' ? 'N/A (surface)' : `${formatNum(result.totalCuYd, 2)} yd³`,
          },
        ]}
        disclaimer={
          state.mode === 'polymeric-joint'
            ? 'Wide joints or small pavers sharply lower sq ft per bag; check package tables.'
            : SAND_DENSITIES_PCF[state.moisture].note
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
      mobileSummaryLabel="Sand Order"
      mobileSummaryValue={primaryStr}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
