import { useEffect, useState } from 'preact/hooks';
import {
  calculateShingles,
  SHINGLE_CLASS_PRESETS,
  type RoofPlaneInput,
  type ShingleAreaMode,
  type ShingleClass,
} from '@/lib/engines/shingle-engine.ts';
import {
  convertLength,
  formatNum,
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

interface ShingleUiState {
  unitSystem: UnitSystem;
  areaMode: ShingleAreaMode;
  planes: RoofPlaneInput[];
  directArea: number;
  directAreaUnit: 'sqFt' | 'sqM';
  pitch12: number;
  wastePct: number;
  shingleClass: ShingleClass;
  sqFtPerBundleInput: string;
  eavesLength: number;
  rakesLength: number;
  ridgeHipLength: number;
  perimeterUnit: LengthUnit;
  starterOnRakes: boolean;
  starterLfPerBundle: string;
  ridgeLfPerBundle: string;
  underlaymentNetSqFtPerRoll: string;
  priceInput: string;
}

function getInitialState(): ShingleUiState {
  return {
    unitSystem: 'us',
    areaMode: 'direct-footprint',
    planes: [{ id: 'p1', label: 'Main Roof Plane', length: 50, width: 40, overhangAdd: 1, unit: 'ft' }],
    directArea: 2000,
    directAreaUnit: 'sqFt',
    pitch12: 6,
    wastePct: 10,
    shingleClass: 'architectural',
    sqFtPerBundleInput: '32.8', // OC Duration spec: 98.4 sq ft per 3-bundle square
    eavesLength: 100,
    rakesLength: 90,
    ridgeHipLength: 50,
    perimeterUnit: 'ft',
    starterOnRakes: true,
    // Accessory coverages below are editable starting values (no opened source; see docs/REVIEW_LOG.md).
    starterLfPerBundle: '120.33',
    ridgeLfPerBundle: '25',
    underlaymentNetSqFtPerRoll: '900',
    priceInput: '',
  };
}

export function ShingleCalculator() {
  const [state, setState] = useState<ShingleUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<ShingleUiState>(window.location.search);
    if (shared && typeof shared.areaMode === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const result = calculateShingles({
    areaMode: state.areaMode,
    planes: state.planes,
    directArea: state.directArea,
    directAreaUnit: state.directAreaUnit,
    pitch12: state.pitch12,
    wastePct: state.wastePct,
    shingleClass: state.shingleClass,
    sqFtPerBundle: parseNum(state.sqFtPerBundleInput, 98.4 / 3),
    eavesLength: state.eavesLength,
    rakesLength: state.rakesLength,
    ridgeHipLength: state.ridgeHipLength,
    perimeterUnit: state.perimeterUnit,
    starterOnRakes: state.starterOnRakes,
    starterLfPerBundle: parseNum(state.starterLfPerBundle, 120.33),
    ridgeLfPerBundle: parseNum(state.ridgeLfPerBundle, 25),
    underlaymentNetSqFtPerRoll: parseNum(state.underlaymentNetSqFtPerRoll, 900),
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const nextDirectArea =
      nextSys === 'metric' && state.directAreaUnit === 'sqFt'
        ? roundClean(state.directArea / SQFT_PER_SQM, 2)
        : nextSys === 'us' && state.directAreaUnit === 'sqM'
          ? roundClean(state.directArea * SQFT_PER_SQM, 1)
          : state.directArea;

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      directArea: nextDirectArea,
      directAreaUnit: nextSys === 'metric' ? 'sqM' : 'sqFt',
      eavesLength: convertLength(prev.eavesLength, prev.perimeterUnit, lenTarget, 2),
      rakesLength: convertLength(prev.rakesLength, prev.perimeterUnit, lenTarget, 2),
      ridgeHipLength: convertLength(prev.ridgeHipLength, prev.perimeterUnit, lenTarget, 2),
      perimeterUnit: lenTarget,
      planes: prev.planes.map((p) => ({
        ...p,
        length: convertLength(p.length, p.unit, lenTarget, 2),
        width: convertLength(p.width, p.unit, lenTarget, 2),
        overhangAdd: convertLength(p.overhangAdd, p.unit, lenTarget, 2),
        unit: lenTarget,
      })),
    }));
  }

  function handleClassChange(shingleClass: ShingleClass) {
    const cov = roundClean(SHINGLE_CLASS_PRESETS[shingleClass].sqFtPerBundle, 2);
    setState((prev) => ({
      ...prev,
      shingleClass,
      sqFtPerBundleInput: String(cov),
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const summaryText = [
    `Shingle Roof Takeoff (${SHINGLE_CLASS_PRESETS[state.shingleClass].label}, ${state.pitch12}/12 pitch, +${state.wastePct}% waste)`,
    `Pitched Area: ${formatNum(result.pitchedAreaSqFt, 1)} ft² (${formatNum(result.pitchedAreaSqM, 1)} m²) | With Waste: ${formatNum(result.areaWithWasteSqFt, 1)} ft²`,
    `Squares: ${result.orderSquares} squares (${formatNum(result.exactSquares, 2)} exact) -> ${result.shingleBundles} shingle bundles`,
    `Accessories: ${result.starterBundles} starter bundles · ${result.ridgeCapBundles} ridge bundles · ${result.underlaymentRolls} underlayment rolls · ${result.dripEdge10FtPieces} drip edge (10 ft)`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: 'direct-footprint', label: 'Footprint Area' },
            { id: 'planes', label: 'L × W Planes' },
            { id: 'direct-pitched', label: 'Pitched Area' },
          ]}
          value={state.areaMode}
          onChange={(areaMode) => setState((prev) => ({ ...prev, areaMode }))}
          ariaLabel="Roof area entry mode"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      {state.areaMode === 'planes' ? (
        <div style="margin-bottom: 0.9rem;">
          <div class={styles.sectionList}>
            {state.planes.map((p, idx) => (
              <div key={p.id} class={styles.sectionCard}>
                <div class={styles.sectionCardHeader}>
                  <span>{p.label}</span>
                  {state.planes.length > 1 && (
                    <button
                      type="button"
                      class={styles.smallBtn}
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          planes: prev.planes.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
                  <DimensionRow
                    id={`sh-l-${p.id}`}
                    label="Building Length"
                    value={String(p.length)}
                    unit={p.unit}
                    units={lenUnits}
                    onValueChange={(v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, length: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                    onUnitChange={(u, v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, unit: u, length: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                  />
                  <DimensionRow
                    id={`sh-w-${p.id}`}
                    label="Building Width"
                    value={String(p.width)}
                    unit={p.unit}
                    units={lenUnits}
                    onValueChange={(v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, width: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                    onUnitChange={(u, v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, unit: u, width: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                  />
                  <DimensionRow
                    id={`sh-oh-${p.id}`}
                    label="Eave/Rake Overhang (per side)"
                    value={String(p.overhangAdd)}
                    unit={p.unit}
                    units={lenUnits}
                    onValueChange={(v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, overhangAdd: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                    onUnitChange={(u, v) =>
                      setState((prev) => ({
                        ...prev,
                        planes: prev.planes.map((item, i) =>
                          i === idx ? { ...item, unit: u, overhangAdd: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            class={styles.addBtn}
            onClick={() =>
              setState((prev) => ({
                ...prev,
                planes: [
                  ...prev.planes,
                  {
                    id: `p-${Date.now()}`,
                    label: `Wing / Garage ${prev.planes.length + 1}`,
                    length: prev.unitSystem === 'us' ? 22 : 6.7,
                    width: prev.unitSystem === 'us' ? 20 : 6.1,
                    overhangAdd: prev.unitSystem === 'us' ? 1 : 0.3,
                    unit: prev.unitSystem === 'us' ? 'ft' : 'm',
                  },
                ],
              }))
            }
          >
            + Add Roof Section / Garage Wing
          </button>
        </div>
      ) : (
        <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-bottom: 0.9rem;">
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="sh-darea">
              <span>
                {state.areaMode === 'direct-pitched'
                  ? 'Sloped Deck Area'
                  : 'Flat House Footprint Area'}
              </span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="sh-darea"
                type="number"
                min="0"
                step="any"
                value={state.directArea}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    directArea: parseNum((e.target as HTMLInputElement).value, 0),
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>{state.directAreaUnit === 'sqFt' ? 'ft²' : 'm²'}</span>
            </div>
          </div>
        </div>
      )}

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-pitch">
            <span>Roof Pitch (X / 12)</span>
            <span class={styles.fieldHint}>+{formatNum(result.pitchIncreasePct, 1)}% slope</span>
          </label>
          <select
            id="sh-pitch"
            value={state.pitch12}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                pitch12: parseNum((e.target as HTMLSelectElement).value, 6),
              }))
            }
            class={styles.fullSelect}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14].map((p) => (
              <option key={p} value={p}>
                {p}/12 ({formatNum((Math.atan(p / 12) * 180) / Math.PI, 1)}°)
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-class">
            <span>Shingle Type</span>
          </label>
          <select
            id="sh-class"
            value={state.shingleClass}
            onChange={(e) =>
              handleClassChange((e.target as HTMLSelectElement).value as ShingleClass)
            }
            class={styles.fullSelect}
          >
            {Object.entries(SHINGLE_CLASS_PRESETS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-cov">
            <span>Coverage per Bundle (ft²)</span>
          </label>
          <input
            id="sh-cov"
            type="number"
            min="10"
            step="0.1"
            value={state.sqFtPerBundleInput}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                shingleClass: 'custom',
                sqFtPerBundleInput: (e.target as HTMLInputElement).value,
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Roof Complexity Waste %</span>
          </span>
          <div class={styles.chipRow}>
            {[10, 12, 15].map((pct) => (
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

        <DimensionRow
          id="sh-eaves"
          label="Eaves Perimeter (Starter)"
          value={String(state.eavesLength)}
          unit={state.perimeterUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, eavesLength: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, perimeterUnit: u, eavesLength: parseNum(v, 0) }))
          }
        />

        <DimensionRow
          id="sh-rakes"
          label="Rakes Perimeter (Drip Edge)"
          value={String(state.rakesLength)}
          unit={state.perimeterUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, rakesLength: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, perimeterUnit: u, rakesLength: parseNum(v, 0) }))
          }
        />

        <DimensionRow
          id="sh-ridge"
          label="Ridge &amp; Hip Length"
          value={String(state.ridgeHipLength)}
          unit={state.perimeterUnit}
          units={lenUnits}
          onValueChange={(v) => setState((prev) => ({ ...prev, ridgeHipLength: parseNum(v, 0) }))}
          onUnitChange={(u, v) =>
            setState((prev) => ({ ...prev, perimeterUnit: u, ridgeHipLength: parseNum(v, 0) }))
          }
        />

        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Starter Strip Runs Along</span>
          </span>
          <div class={styles.chipRow}>
            <button
              type="button"
              class={`${styles.chipBtn} ${state.starterOnRakes ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, starterOnRakes: true }))}
            >
              Eaves + rakes
            </button>
            <button
              type="button"
              class={`${styles.chipBtn} ${!state.starterOnRakes ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, starterOnRakes: false }))}
            >
              Eaves only
            </button>
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-starter-cov">
            <span>Starter Coverage (ft per bundle)</span>
            <span class={styles.fieldHint}>check wrapper</span>
          </label>
          <input
            id="sh-starter-cov"
            type="number"
            min="1"
            step="any"
            value={state.starterLfPerBundle}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                starterLfPerBundle: (e.target as HTMLInputElement).value,
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-ridge-cov">
            <span>Ridge Cap Coverage (ft per bundle)</span>
            <span class={styles.fieldHint}>check wrapper</span>
          </label>
          <input
            id="sh-ridge-cov"
            type="number"
            min="1"
            step="any"
            value={state.ridgeLfPerBundle}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                ridgeLfPerBundle: (e.target as HTMLInputElement).value,
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="sh-underlay-cov">
            <span>Underlayment Net Coverage (ft² per roll)</span>
            <span class={styles.fieldHint}>after laps</span>
          </label>
          <input
            id="sh-underlay-cov"
            type="number"
            min="1"
            step="any"
            value={state.underlaymentNetSqFtPerRoll}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                underlaymentNetSqFtPerRoll: (e.target as HTMLInputElement).value,
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>
      </div>

      <CostOptionalBox
        id="sh-price"
        label="Supplier Price per Shingle Bundle"
        unitLabel="/ bundle"
        quantity={result.shingleBundles}
        quantityUnitLabel="bundles"
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Pitched Roof Plane Projection"
        scaleNote={`${state.pitch12}/12 multiplier ${formatNum(result.pitchFactor, 4)}× (+${formatNum(result.pitchIncreasePct, 1)}%)`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Gable roof plan showing ridge, eaves, and rakes">
          <rect x="65" y="22" width="230" height="84" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
          <line x1="65" y1="64" x2="295" y2="64" stroke="var(--amber)" stroke-width="3" />
          <line x1="65" y1="22" x2="295" y2="22" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 2" />
          <line x1="65" y1="106" x2="295" y2="106" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 2" />
          <text x="180" y="56" text-anchor="middle" fill="var(--amber)" font-size="10.5" font-family="var(--font-mono)">
            Ridge Cap ({state.ridgeHipLength} {state.perimeterUnit})
          </text>
          <text x="180" y="96" text-anchor="middle" fill="var(--ink)" font-size="10" font-family="var(--font-mono)">
            Eaves (Starter + Drip Edge) · Pitched {formatNum(result.pitchedAreaSqFt, 0)} ft²
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Shingles Needed (${result.orderSquares} Squares)`}
        primaryValue={`${result.shingleBundles} bundles`}
        subline={`Sloped ${formatNum(result.pitchedAreaSqFt, 1)} ft² → +${state.wastePct}% = ${formatNum(result.areaWithWasteSqFt, 1)} ft² (${formatNum(result.exactSquares, 2)} sq)`}
        metrics={[
          { label: 'Starter Strip Bundles', value: `${result.starterBundles} bundles` },
          { label: 'Ridge Cap Bundles', value: `${result.ridgeCapBundles} bundles` },
          { label: 'Underlayment Rolls', value: `${result.underlaymentRolls} rolls` },
          { label: 'Drip Edge (10 ft)', value: `${result.dripEdge10FtPieces} pcs` },
        ]}
        stepProof={`${formatNum(result.footprintSqFt, 0)} ft² footprint × ${formatNum(result.pitchFactor, 4)} pitch factor = ${formatNum(result.pitchedAreaSqFt, 1)} ft²`}
        disclaimer={
          result.lowSlopeProhibited
            ? 'Warning: Below 2:12. The Owens Corning Duration instructions only cover 2:12 and steeper; check your shingle maker’s instructions and local code before using shingles here.'
            : result.doubleUnderlaymentRequired
              ? 'Notice (2:12 to under 4:12): Owens Corning Duration instructions call for two layers of synthetic underlayment or a self-adhered ice & water barrier, so the underlayment count is doubled.'
              : SHINGLE_CLASS_PRESETS[state.shingleClass].note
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
      mobileSummaryLabel="Shingle Order"
      mobileSummaryValue={`${result.shingleBundles} bundles (${result.orderSquares} sq)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
