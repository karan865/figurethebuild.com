import { useEffect, useState } from 'preact/hooks';
import {
  calculateFillDirt,
  FILL_DIRT_DENSITIES,
  type FillDirtMaterial,
  type FillDirtShape,
} from '@/lib/engines/fill-dirt-engine.ts';
import {
  convertLength,
  formatNum,
  parseNum,
  roundClean,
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

interface FillDirtUiState {
  unitSystem: UnitSystem;
  shape: FillDirtShape;
  length: number;
  lengthUnit: LengthUnit;
  width1: number;
  width2: number;
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  sloped: boolean;
  depth1: number;
  depth2: number;
  depthUnit: LengthUnit;
  settlingPct: number;
  material: FillDirtMaterial;
  densityInput: string;
  truckCapInput: string;
  priceInput: string;
}

const SHAPE_OPTIONS: readonly { id: FillDirtShape; label: string }[] = [
  { id: 'rectangle', label: 'Rectangle' },
  { id: 'trapezoid', label: 'Trapezoid' },
  { id: 'circle', label: 'Circle' },
  { id: 'triangle', label: 'Triangle' },
];

function getInitialState(): FillDirtUiState {
  return {
    unitSystem: 'us',
    shape: 'rectangle',
    length: 30,
    lengthUnit: 'ft',
    width1: 18,
    width2: 12,
    widthUnit: 'ft',
    diameter: 20,
    diameterUnit: 'ft',
    sloped: false,
    depth1: 6,
    depth2: 12,
    depthUnit: 'in',
    settlingPct: 15,
    material: 'fill-dry',
    densityInput: '2000',
    truckCapInput: '',
    priceInput: '',
  };
}

export function FillDirtCalculator() {
  const [state, setState] = useState<FillDirtUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<FillDirtUiState>(window.location.search);
    if (shared && typeof shared.shape === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const densityLbYd =
    state.unitSystem === 'us'
      ? parseNum(state.densityInput, 2000)
      : parseNum(state.densityInput, 1187) * (2.20462262 / 1.30795062);

  const rawTruck = state.truckCapInput.trim();
  const truckCapVal = rawTruck ? parseNum(rawTruck, 0) : 0;
  const truckCapCuYd =
    truckCapVal > 0 ? (state.unitSystem === 'us' ? truckCapVal : truckCapVal * 1.30795062) : null;

  const result = calculateFillDirt({
    shape: state.shape,
    length: state.length,
    lengthUnit: state.lengthUnit,
    width1: state.width1,
    width2: state.width2,
    widthUnit: state.widthUnit,
    diameter: state.diameter,
    diameterUnit: state.diameterUnit,
    sloped: state.sloped,
    depth1: state.depth1,
    depth2: state.depth2,
    depthUnit: state.depthUnit,
    settlingAllowancePct: state.settlingPct,
    densityLbPerCuYd: densityLbYd,
    truckCapacityCuYd: truckCapCuYd,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const depTarget: LengthUnit = nextSys === 'us' ? 'in' : 'cm';

    const curDens = parseNum(state.densityInput, nextSys === 'metric' ? 2000 : 1187);
    const nextDens =
      nextSys === 'metric'
        ? roundClean(curDens * 0.593276, 0)
        : roundClean(curDens / 0.593276, 0);

    const curTruck = state.truckCapInput.trim() ? parseNum(state.truckCapInput, 0) : 0;
    const nextTruck =
      curTruck > 0
        ? String(
            roundClean(nextSys === 'metric' ? curTruck * 0.764555 : curTruck / 0.764555, 2),
          )
        : '';

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      length: convertLength(prev.length, prev.lengthUnit, lenTarget, 3),
      lengthUnit: lenTarget,
      width1: convertLength(prev.width1, prev.widthUnit, lenTarget, 3),
      width2: convertLength(prev.width2, prev.widthUnit, lenTarget, 3),
      widthUnit: lenTarget,
      diameter: convertLength(prev.diameter, prev.diameterUnit, lenTarget, 3),
      diameterUnit: lenTarget,
      depth1: convertLength(prev.depth1, prev.depthUnit, depTarget, 1),
      depth2: convertLength(prev.depth2, prev.depthUnit, depTarget, 1),
      depthUnit: depTarget,
      densityInput: String(nextDens),
      truckCapInput: nextTruck,
    }));
  }

  function handleMaterialChange(mat: FillDirtMaterial) {
    const lbYd = FILL_DIRT_DENSITIES[mat].lbPerCuYd;
    const val = state.unitSystem === 'us' ? lbYd : roundClean(lbYd * 0.593276, 0);
    setState((prev) => ({ ...prev, material: mat, densityInput: String(val) }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const primaryStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.looseOrderCuYd, 2)} loose yd³`
      : `${formatNum(result.looseOrderCuM, 2)} loose m³`;

  const sublineStr =
    state.unitSystem === 'us'
      ? `Net finished: ${formatNum(result.finishedCuYd, 2)} yd³ · Est. ${formatNum(result.shortTons, 2)} tons`
      : `${formatNum(result.looseOrderCuYd, 2)} yd³ · Est. ${formatNum(result.metricTonnes, 2)} tonnes`;

  const summaryText = [
    `Fill Dirt Takeoff (${FILL_DIRT_DENSITIES[state.material].label})`,
    `Compacted Target: ${formatNum(result.finishedCuYd, 2)} yd³`,
    `Order Loose (+${state.settlingPct}% settling): ${formatNum(result.looseOrderCuYd, 2)} yd³ (${formatNum(result.looseOrderCuM, 2)} m³)`,
    `Estimated Weight: ${formatNum(result.shortTons, 2)} tons (${formatNum(result.weightLb, 0)} lb)`,
    result.truckloads !== null ? `Truckloads: ${result.truckloads}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const metrics = [
    { label: 'Net Grade Volume', value: `${formatNum(result.finishedCuYd, 2)} yd³` },
    { label: 'Est. Haul Weight', value: `${formatNum(result.shortTons, 2)} tons` },
    { label: 'Metric Tonnes', value: `${formatNum(result.metricTonnes, 2)} t` },
    {
      label: 'Dump Truck Loads',
      value: result.truckloads !== null ? `${result.truckloads} loads` : 'Enter truck cap.',
    },
  ];

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={SHAPE_OPTIONS}
          value={state.shape}
          onChange={(shape) => setState((prev) => ({ ...prev, shape }))}
          ariaLabel="Fill area shape"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
        {state.shape === 'circle' ? (
          <DimensionRow
            id="fd-dia"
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
              id="fd-len"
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
              id="fd-w1"
              label={state.shape === 'trapezoid' ? 'Width End 1' : 'Width'}
              value={String(state.width1)}
              unit={state.widthUnit}
              units={lenUnits}
              onValueChange={(v) => setState((prev) => ({ ...prev, width1: parseNum(v, 0) }))}
              onUnitChange={(u, v) =>
                setState((prev) => ({ ...prev, widthUnit: u, width1: parseNum(v, 0) }))
              }
            />
            {state.shape === 'trapezoid' && (
              <DimensionRow
                id="fd-w2"
                label="Width End 2"
                value={String(state.width2)}
                unit={state.widthUnit}
                units={lenUnits}
                onValueChange={(v) => setState((prev) => ({ ...prev, width2: parseNum(v, 0) }))}
                onUnitChange={(u, v) =>
                  setState((prev) => ({ ...prev, widthUnit: u, width2: parseNum(v, 0) }))
                }
              />
            )}
          </>
        )}

        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Depth Profile</span>
          </span>
          <div class={styles.chipRow}>
            <button
              type="button"
              class={`${styles.chipBtn} ${!state.sloped ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, sloped: false }))}
            >
              Uniform
            </button>
            <button
              type="button"
              class={`${styles.chipBtn} ${state.sloped ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, sloped: true }))}
            >
              Sloped (D₁ → D₂)
            </button>
          </div>
        </div>

        <DimensionRow
          id="fd-d1"
          label={state.sloped ? 'Shallow Depth (D₁)' : 'Target Depth'}
          value={String(state.depth1)}
          unit={state.depthUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, depth1: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, depthUnit: u, depth1: parseNum(v, 0) }))
          }
        />

        {state.sloped && (
          <DimensionRow
            id="fd-d2"
            label="Deep End Depth (D₂)"
            value={String(state.depth2)}
            unit={state.depthUnit}
            units={lenUnits}
            onValueChange={(v) => setState((prev) => ({ ...prev, depth2: parseNum(v, 0) }))}
            onUnitChange={(u, v) =>
              setState((prev) => ({ ...prev, depthUnit: u, depth2: parseNum(v, 0) }))
            }
          />
        )}

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="fd-mat">
            <span>Soil Type</span>
          </label>
          <select
            id="fd-mat"
            value={state.material}
            onChange={(e) =>
              handleMaterialChange((e.target as HTMLSelectElement).value as FillDirtMaterial)
            }
            class={styles.fullSelect}
          >
            {Object.entries(FILL_DIRT_DENSITIES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="fd-dens">
            <span>Bulk Weight (Editable)</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="fd-dens"
              type="number"
              min="400"
              step="any"
              value={state.densityInput}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  material: 'custom',
                  densityInput: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'lb/yd³' : 'kg/m³'}</span>
          </div>
        </div>
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 0.9rem;">
        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Compaction / Settling Extra %</span>
          </span>
          <div class={styles.chipRow}>
            {[0, 10, 15, 20].map((pct) => (
              <button
                key={pct}
                type="button"
                class={`${styles.chipBtn} ${state.settlingPct === pct ? styles.chipBtnActive : ''}`}
                onClick={() => setState((prev) => ({ ...prev, settlingPct: pct }))}
              >
                +{pct}%
              </button>
            ))}
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="fd-truck">
            <span>Optional Dump Truck Capacity</span>
            <span class={styles.fieldHint}>Leave blank if unknown</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="fd-truck"
              type="number"
              min="1"
              step="1"
              placeholder="e.g. truck yd³"
              value={state.truckCapInput}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  truckCapInput: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'yd³' : 'm³'}</span>
          </div>
        </div>
      </div>

      <CostOptionalBox
        id="fd-price"
        label={state.unitSystem === 'us' ? 'Supplier Price per yd³' : 'Supplier Price per m³'}
        unitLabel={state.unitSystem === 'us' ? '/ yd³' : '/ m³'}
        quantity={state.unitSystem === 'us' ? result.looseOrderCuYd : result.looseOrderCuM}
        quantityUnitLabel={state.unitSystem === 'us' ? 'yd³' : 'm³'}
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Grade Profile: Finished vs Loose Swell"
        scaleNote={
          state.sloped
            ? `D₁ ${state.depth1} → D₂ ${state.depth2} ${state.depthUnit} (+${state.settlingPct}% loose)`
            : `Uniform ${state.depth1} ${state.depthUnit} (+${state.settlingPct}% loose)`
        }
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Sloped fill dirt cross section">
          <line
            x1="40"
            y1="38"
            x2="320"
            y2="38"
            stroke="var(--amber)"
            stroke-width="2"
            stroke-dasharray="5 3"
          />
          <polygon
            points={
              state.sloped
                ? '40,60 320,60 320,104 40,74'
                : '40,56 320,56 320,92 40,92'
            }
            fill="var(--primary-soft)"
            stroke="var(--primary)"
            stroke-width="2"
          />
          <text x="180" y="28" text-anchor="middle" fill="var(--amber)" font-size="10" font-family="var(--font-mono)">
            Loose Delivery Line (+{state.settlingPct}% settling allowance)
          </text>
          <text x="52" y="118" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            D₁: {state.depth1} {state.depthUnit}
          </text>
          {state.sloped && (
            <text x="308" y="118" text-anchor="end" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
              D₂: {state.depth2} {state.depthUnit}
            </text>
          )}
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow="Loose Fill Order Volume"
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={metrics}
        stepProof={`Area ${formatNum(result.areaSqFt, 0)} ft² × avg depth ${formatNum(result.avgDepthFt * 12, 1)} in = ${formatNum(result.finishedCuYd, 2)} yd³ net`}
        disclaimer={FILL_DIRT_DENSITIES[state.material].note}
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
      mobileSummaryLabel="Fill Dirt Order"
      mobileSummaryValue={`${primaryStr} (${formatNum(result.shortTons, 1)} t)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
