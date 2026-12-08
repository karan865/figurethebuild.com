import { useEffect, useState } from 'preact/hooks';
import {
  calculateCubicYard,
  createDefaultCubicYardSection,
  type CubicYardMaterialMode,
  type CubicYardSectionInput,
  type CubicYardShape,
  type DirectVolumeUnit,
} from '@/lib/engines/cubic-yard-engine.ts';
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

interface CubicYardUiState {
  unitSystem: UnitSystem;
  materialMode: CubicYardMaterialMode;
  sections: CubicYardSectionInput[];
  wastePct: number;
  priceInput: string;
}

const SHAPE_OPTIONS: readonly { id: CubicYardShape; label: string }[] = [
  { id: 'rectangle', label: 'Rectangle Bed' },
  { id: 'circle-ring', label: 'Circle / Tree Ring' },
  { id: 'triangle', label: 'Triangle Bed' },
  { id: 'direct', label: 'Direct Convert' },
];

function getInitialState(): CubicYardUiState {
  return {
    unitSystem: 'us',
    materialMode: 'mulch',
    sections: [createDefaultCubicYardSection('bed-1', 'Bed 1')],
    wastePct: 5,
    priceInput: '',
  };
}

export function CubicYardCalculator() {
  const [state, setState] = useState<CubicYardUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<CubicYardUiState>(window.location.search);
    if (shared && Array.isArray(shared.sections) && shared.sections.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const result = calculateCubicYard({
    sections: state.sections,
    wastePct: state.wastePct,
    materialMode: state.materialMode,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const depthTarget: LengthUnit = nextSys === 'us' ? 'in' : 'cm';

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      sections: prev.sections.map((s) => ({
        ...s,
        length: convertLength(s.length, s.lengthUnit, lenTarget, 3),
        lengthUnit: lenTarget,
        width: convertLength(s.width, s.widthUnit, lenTarget, 3),
        widthUnit: lenTarget,
        depth: convertLength(s.depth, s.depthUnit, depthTarget, 1),
        depthUnit: depthTarget,
        outerDiameter: convertLength(s.outerDiameter, s.diameterUnit, lenTarget, 3),
        innerDiameter: convertLength(s.innerDiameter, s.diameterUnit, lenTarget, 3),
        diameterUnit: lenTarget,
      })),
    }));
  }

  function updateSection(idx: number, patch: Partial<CubicYardSectionInput>) {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  }

  function addSection() {
    const n = state.sections.length + 1;
    const sec = createDefaultCubicYardSection(`bed-${Date.now()}`, `Bed ${n}`);
    if (state.unitSystem === 'metric') {
      sec.length = 6;
      sec.lengthUnit = 'm';
      sec.width = 3;
      sec.widthUnit = 'm';
      sec.depth = 7.5;
      sec.depthUnit = 'cm';
      sec.outerDiameter = 2.5;
      sec.innerDiameter = 0.6;
      sec.diameterUnit = 'm';
    }
    setState((prev) => ({ ...prev, sections: [...prev.sections, sec] }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];
  const active = state.sections[0];

  const primaryStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.totalCuYd, 2)} yd³`
      : `${formatNum(result.totalCuM, 2)} m³`;

  const sublineStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.totalCuFt, 1)} ft³ · ${formatNum(result.totalCuM, 3)} m³ · ${formatNum(result.usGallons, 1)} US gal`
      : `${formatNum(result.totalCuYd, 2)} yd³ · ${formatNum(result.totalCuFt, 1)} ft³`;

  const summaryText = [
    `Bulk Landscape Yardage (${state.materialMode})`,
    `Total Volume: ${formatNum(result.totalCuYd, 2)} yd³ (${formatNum(result.totalCuFt, 1)} ft³ / ${formatNum(result.totalCuM, 2)} m³)`,
    `2 cu ft Bags: ${result.bags2CuFt} | 3 cu ft Bags: ${result.bags3CuFt}`,
    `US Gallons Equivalent: ${formatNum(result.usGallons, 1)} gal`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={SHAPE_OPTIONS}
          value={active.shape}
          onChange={(shape) => updateSection(0, { shape })}
          ariaLabel="Landscape bed shape"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={styles.fieldRow} style="margin-bottom: 0.9rem;">
        <span class={styles.fieldLabel}>
          <span>Material Application</span>
        </span>
        <ShapeTabs
          options={[
            { id: 'mulch', label: 'Mulch / Bark' },
            { id: 'topsoil', label: 'Topsoil / Compost' },
            { id: 'pure-volume', label: 'Pure Volume (0% Waste)' },
          ]}
          value={state.materialMode}
          onChange={(materialMode) =>
            setState((prev) => ({
              ...prev,
              materialMode,
              wastePct: materialMode === 'pure-volume' ? 0 : prev.wastePct || 5,
            }))
          }
          ariaLabel="Material mode"
        />
      </div>

      <div class={styles.sectionList}>
        {state.sections.map((sec, idx) => (
          <div key={sec.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>{sec.label}</span>
              <div class={styles.chipRow}>
                <select
                  id={`cyshape-${sec.id}`}
                  name={`cyshape-${sec.id}`}
                  aria-label={`${sec.label} shape`}
                  value={sec.shape}
                  onChange={(e) =>
                    updateSection(idx, {
                      shape: (e.target as HTMLSelectElement).value as CubicYardShape,
                    })
                  }
                  class={styles.unitSelect}
                >
                  {SHAPE_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
                {state.sections.length > 1 && (
                  <button
                    type="button"
                    class={styles.smallBtn}
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        sections: prev.sections.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
              {(sec.shape === 'rectangle' || sec.shape === 'triangle') && (
                <>
                  <DimensionRow
                    id={`cylen-${sec.id}`}
                    label={sec.shape === 'triangle' ? 'Base' : 'Length'}
                    value={String(sec.length)}
                    unit={sec.lengthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { length: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { lengthUnit: u, length: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`cywid-${sec.id}`}
                    label={sec.shape === 'triangle' ? 'Height' : 'Width'}
                    value={String(sec.width)}
                    unit={sec.widthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { width: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { widthUnit: u, width: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`cydep-${sec.id}`}
                    label="Depth"
                    value={String(sec.depth)}
                    unit={sec.depthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { depth: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { depthUnit: u, depth: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              {sec.shape === 'circle-ring' && (
                <>
                  <DimensionRow
                    id={`cyout-${sec.id}`}
                    label="Outer Diameter"
                    value={String(sec.outerDiameter)}
                    unit={sec.diameterUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { outerDiameter: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { diameterUnit: u, outerDiameter: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`cyin-${sec.id}`}
                    label="Inner Trunk Cutout (0 = full circle)"
                    value={String(sec.innerDiameter)}
                    unit={sec.diameterUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { innerDiameter: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { diameterUnit: u, innerDiameter: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`cycdep-${sec.id}`}
                    label="Depth"
                    value={String(sec.depth)}
                    unit={sec.depthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { depth: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { depthUnit: u, depth: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              {sec.shape === 'direct' && (
                <div class={styles.fieldRow}>
                  <label class={styles.fieldLabel} for={`cydir-${sec.id}`}>
                    <span>Known Volume</span>
                  </label>
                  <div class={styles.inputGroup}>
                    <input
                      id={`cydir-${sec.id}`}
                      type="number"
                      min="0"
                      step="any"
                      value={sec.directVolume}
                      onInput={(e) =>
                        updateSection(idx, {
                          directVolume: parseNum((e.target as HTMLInputElement).value, 0),
                        })
                      }
                      class={styles.numInput}
                    />
                    <select
                      id={`cydir-unit-${sec.id}`}
                      name={`cydir-unit-${sec.id}`}
                      aria-label="Known volume unit"
                      value={sec.directUnit}
                      onChange={(e) =>
                        updateSection(idx, {
                          directUnit: (e.target as HTMLSelectElement).value as DirectVolumeUnit,
                        })
                      }
                      class={styles.unitSelect}
                    >
                      <option value="cuFt">ft³</option>
                      <option value="cuYd">yd³</option>
                      <option value="cuM">m³</option>
                    </select>
                  </div>
                </div>
              )}

              <div class={styles.fieldRow}>
                <label class={styles.fieldLabel} for={`cyqty-${sec.id}`}>
                  <span>Count</span>
                </label>
                <div class={styles.inputGroup}>
                  <input
                    id={`cyqty-${sec.id}`}
                    type="number"
                    min="1"
                    step="1"
                    value={sec.quantity}
                    onInput={(e) =>
                      updateSection(idx, {
                        quantity: parseNum((e.target as HTMLInputElement).value, 1),
                      })
                    }
                    class={styles.numInput}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button type="button" class={styles.addBtn} onClick={addSection}>
        + Add Another Bed or Zone
      </button>

      {state.materialMode !== 'pure-volume' && (
        <div class={styles.fieldRow} style="margin-top: 1rem;">
          <span class={styles.fieldLabel}>
            <span>Settling / Waste Allowance %</span>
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
      )}

      <CostOptionalBox
        id="cy-price"
        label={state.unitSystem === 'us' ? 'Supplier Price per yd³' : 'Supplier Price per m³'}
        unitLabel={state.unitSystem === 'us' ? '/ yd³' : '/ m³'}
        quantity={state.unitSystem === 'us' ? result.totalCuYd : result.totalCuM}
        quantityUnitLabel={state.unitSystem === 'us' ? 'yd³' : 'm³'}
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title={`Bulk Shape: ${active.shape.toUpperCase()}`}
        scaleNote={`${formatNum(result.totalCuFt, 1)} ft³ = ${formatNum(result.totalCuYd, 2)} yd³`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Landscape bed volume diagram">
          {active.shape === 'circle-ring' ? (
            <g>
              <circle cx="180" cy="64" r="48" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
              {active.innerDiameter > 0 && (
                <circle cx="180" cy="64" r="16" fill="var(--bg-grid)" stroke="var(--amber)" stroke-width="2" stroke-dasharray="3 2" />
              )}
              <text x="180" y="124" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
                Outer Ø {active.outerDiameter} {active.diameterUnit} − Inner Ø {active.innerDiameter} {active.diameterUnit}
              </text>
            </g>
          ) : active.shape === 'triangle' ? (
            <g>
              <polygon points="85,102 275,102 180,26" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
              <text x="180" y="122" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
                0.5 × {active.length} {active.lengthUnit} × {active.width} {active.widthUnit} × {active.depth} {active.depthUnit}
              </text>
            </g>
          ) : (
            <g>
              <rect x="75" y="28" width="210" height="68" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" rx="3" />
              <text x="180" y="66" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-family="var(--font-mono)">
                {active.shape === 'direct'
                  ? `${active.directVolume} ${active.directUnit}`
                  : `${active.length} ${active.lengthUnit} × ${active.width} ${active.widthUnit} × ${active.depth} ${active.depthUnit}`}
              </text>
            </g>
          )}
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow="Total Bulk Volume"
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          { label: '2 cu ft Mulch Bags', value: `${result.bags2CuFt} bags` },
          { label: '3 cu ft Mulch Bags', value: `${result.bags3CuFt} bags` },
          { label: 'Cubic Inches', value: formatNum(result.totalCuIn, 0) },
          { label: 'US Gallons', value: `${formatNum(result.usGallons, 1)} gal` },
        ]}
        disclaimer={
          result.treeRingClamped
            ? 'Inner trunk diameter was >= outer diameter; ring area clamped to 0.'
            : 'Volume does not equal weight: use Stone, Sand, or Fill Dirt tools when ordering by tons.'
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
      mobileSummaryLabel="Bulk Volume"
      mobileSummaryValue={`${primaryStr} (${result.bags2CuFt} × 2 ft³)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
