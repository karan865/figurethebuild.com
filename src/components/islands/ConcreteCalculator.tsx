import { useEffect, useState } from 'preact/hooks';
import {
  calculateConcrete,
  createDefaultConcreteSection,
  type ConcreteMixRatio,
  type ConcreteSectionInput,
  type ConcreteShape,
} from '@/lib/engines/concrete-engine.ts';
import {
  convertLength,
  formatNum,
  kgPerCuMToLbPerCuFt,
  lbPerCuFtToKgPerCuM,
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

interface ConcreteUiState {
  unitSystem: UnitSystem;
  sections: ConcreteSectionInput[];
  wastePct: number;
  densityInput: string;
  mixMode: 'ready-mix' | 'bags' | 'site-mix';
  mixRatio: ConcreteMixRatio;
  dryBulkFactor: string;
  cementSackCuFt: string;
  metricBagYield: string;
  priceInput: string;
}

const SHAPE_OPTIONS: readonly { id: ConcreteShape; label: string }[] = [
  { id: 'slab', label: 'Slab / Patio' },
  { id: 'footing', label: 'Footing / Wall' },
  { id: 'column', label: 'Column / Pier' },
  { id: 'curb', label: 'Curb & Gutter' },
  { id: 'stairs', label: 'Solid Stairs' },
];

const WASTE_CHIPS = [0, 5, 10, 15] as const;

function getInitialState(): ConcreteUiState {
  return {
    unitSystem: 'us',
    sections: [createDefaultConcreteSection('sec-1', 'Section 1')],
    wastePct: 10,
    densityInput: '150',
    mixMode: 'ready-mix',
    mixRatio: '1:2:3',
    // Site-mix starting values (no opened source; editable, logged in docs/REVIEW_LOG.md)
    dryBulkFactor: '1.54',
    cementSackCuFt: '1',
    metricBagYield: '0.014',
    priceInput: '',
  };
}

export function ConcreteCalculator() {
  const [state, setState] = useState<ConcreteUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<ConcreteUiState>(window.location.search);
    if (shared && Array.isArray(shared.sections) && shared.sections.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const densityPcf =
    state.unitSystem === 'us'
      ? parseNum(state.densityInput, 150)
      : kgPerCuMToLbPerCuFt(parseNum(state.densityInput, 2403));

  const result = calculateConcrete({
    sections: state.sections,
    wastePct: state.wastePct,
    densityLbPerCuFt: densityPcf,
    mixRatio: state.mixRatio,
    dryBulkFactor: parseNum(state.dryBulkFactor, 1.54),
    cementSackCuFt: parseNum(state.cementSackCuFt, 1),
    metricBagYieldCuM: parseNum(state.metricBagYield, 0.014),
  });

  const activeSec = state.sections[0];

  function handleSystemToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const smallTarget: LengthUnit = nextSys === 'us' ? 'in' : 'mm';

    const convertedSections = state.sections.map((s) => ({
      ...s,
      length: convertLength(s.length, s.lengthUnit, lenTarget, 4),
      lengthUnit: lenTarget,
      width: convertLength(s.width, s.widthUnit, lenTarget, 4),
      widthUnit: lenTarget,
      thickness:
        s.shape === 'column' || s.shape === 'footing'
          ? convertLength(s.thickness, s.thicknessUnit, lenTarget, 4)
          : convertLength(s.thickness, s.thicknessUnit, smallTarget, 2),
      thicknessUnit: s.shape === 'column' || s.shape === 'footing' ? lenTarget : smallTarget,
      diameter: convertLength(s.diameter, s.diameterUnit, smallTarget, 2),
      diameterUnit: smallTarget,
      curbHeight: convertLength(s.curbHeight, s.curbUnit, smallTarget, 2),
      curbWidth: convertLength(s.curbWidth, s.curbUnit, smallTarget, 2),
      gutterWidth: convertLength(s.gutterWidth, s.curbUnit, smallTarget, 2),
      gutterThickness: convertLength(s.gutterThickness, s.curbUnit, smallTarget, 2),
      curbUnit: smallTarget,
      riser: convertLength(s.riser, s.stairStepUnit, smallTarget, 2),
      tread: convertLength(s.tread, s.stairStepUnit, smallTarget, 2),
      stairStepUnit: smallTarget,
      platformDepth: convertLength(s.platformDepth, s.platformUnit, lenTarget, 4),
      platformUnit: lenTarget,
    }));

    const curDensity = parseNum(state.densityInput, nextSys === 'metric' ? 150 : 2403);
    const nextDensity =
      nextSys === 'metric'
        ? roundClean(lbPerCuFtToKgPerCuM(curDensity), 1)
        : roundClean(kgPerCuMToLbPerCuFt(curDensity), 1);

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      sections: convertedSections,
      densityInput: String(nextDensity),
    }));
  }

  function updateSection(idx: number, patch: Partial<ConcreteSectionInput>) {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec)),
    }));
  }

  function addSection() {
    const n = state.sections.length + 1;
    const base = createDefaultConcreteSection(`sec-${Date.now()}`, `Section ${n}`);
    if (state.unitSystem === 'metric') {
      base.length = 3.5;
      base.lengthUnit = 'm';
      base.width = 3;
      base.widthUnit = 'm';
      base.thickness = 100;
      base.thicknessUnit = 'mm';
    }
    setState((prev) => ({ ...prev, sections: [...prev.sections, base] }));
  }

  function removeSection(idx: number) {
    if (state.sections.length <= 1) return;
    setState((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx),
    }));
  }

  const primaryStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.totalCuYd, 2)} yd³`
      : `${formatNum(result.totalCuM, 2)} m³`;

  const sublineStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.totalCuFt, 1)} ft³ · ${formatNum(result.totalCuM, 2)} m³ · Order ${formatNum(result.suggestedOrderCuYd, 2)} yd³`
      : `${formatNum(result.totalCuYd, 2)} yd³ · ${formatNum(result.totalCuFt, 1)} ft³`;

  const summaryText = [
    `Concrete Takeoff (${state.sections.length} section${state.sections.length > 1 ? 's' : ''}, +${state.wastePct}% waste)`,
    `Total Volume: ${formatNum(result.totalCuYd, 2)} yd³ (${formatNum(result.totalCuFt, 1)} ft³ / ${formatNum(result.totalCuM, 2)} m³)`,
    `Ready-Mix Quarter-Yard Order: ${formatNum(result.suggestedOrderCuYd, 2)} yd³`,
    `80 lb Bags: ${result.bags80Lb} | 60 lb Bags: ${result.bags60Lb} | 50 lb: ${result.bags50Lb} | 40 lb: ${result.bags40Lb}`,
    `Estimated Weight: ${formatNum(result.weightLb, 0)} lb (${formatNum(result.weightKg, 0)} kg)`,
  ].join('\n');

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={SHAPE_OPTIONS}
          value={activeSec.shape}
          onChange={(shape) => updateSection(0, { shape })}
          ariaLabel="Concrete shape mode"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleSystemToggle} />
      </div>

      <div class={styles.sectionList}>
        {state.sections.map((sec, idx) => (
          <div key={sec.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>
                {sec.label} ({sec.shape})
              </span>
              <div class={styles.chipRow}>
                <select
                  id={`shape-${sec.id}`}
                  name={`shape-${sec.id}`}
                  aria-label={`${sec.label} shape`}
                  value={sec.shape}
                  onChange={(e) =>
                    updateSection(idx, {
                      shape: (e.target as HTMLSelectElement).value as ConcreteShape,
                    })
                  }
                  class={styles.unitSelect}
                >
                  {SHAPE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {state.sections.length > 1 && (
                  <button
                    type="button"
                    class={styles.smallBtn}
                    onClick={() => removeSection(idx)}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
              {(sec.shape === 'slab' || sec.shape === 'footing') && (
                <>
                  <DimensionRow
                    id={`len-${sec.id}`}
                    label="Length"
                    value={String(sec.length)}
                    unit={sec.lengthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { length: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { lengthUnit: u, length: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`wid-${sec.id}`}
                    label="Width"
                    value={String(sec.width)}
                    unit={sec.widthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { width: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { widthUnit: u, width: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`thk-${sec.id}`}
                    label={sec.shape === 'footing' ? 'Depth / Height' : 'Thickness'}
                    value={String(sec.thickness)}
                    unit={sec.thicknessUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { thickness: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { thicknessUnit: u, thickness: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              {sec.shape === 'column' && (
                <>
                  <DimensionRow
                    id={`dia-${sec.id}`}
                    label="Diameter"
                    value={String(sec.diameter)}
                    unit={sec.diameterUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { diameter: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { diameterUnit: u, diameter: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`colh-${sec.id}`}
                    label="Column Height"
                    value={String(sec.thickness)}
                    unit={sec.thicknessUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { thickness: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { thicknessUnit: u, thickness: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              {sec.shape === 'curb' && (
                <>
                  <DimensionRow
                    id={`clen-${sec.id}`}
                    label="Curb Run Length"
                    value={String(sec.length)}
                    unit={sec.lengthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { length: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { lengthUnit: u, length: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`ch-${sec.id}`}
                    label="Curb Height"
                    value={String(sec.curbHeight)}
                    unit={sec.curbUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { curbHeight: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { curbUnit: u, curbHeight: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`cw-${sec.id}`}
                    label="Curb Thickness"
                    value={String(sec.curbWidth)}
                    unit={sec.curbUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { curbWidth: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { curbUnit: u, curbWidth: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`gw-${sec.id}`}
                    label="Gutter Width"
                    value={String(sec.gutterWidth)}
                    unit={sec.curbUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { gutterWidth: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { curbUnit: u, gutterWidth: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`gt-${sec.id}`}
                    label="Gutter Thickness"
                    value={String(sec.gutterThickness)}
                    unit={sec.curbUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { gutterThickness: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { curbUnit: u, gutterThickness: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              {sec.shape === 'stairs' && (
                <>
                  <div class={styles.fieldRow}>
                    <label class={styles.fieldLabel} for={`steps-${sec.id}`}>
                      <span>Number of Steps (n)</span>
                    </label>
                    <div class={styles.inputGroup}>
                      <input
                        id={`steps-${sec.id}`}
                        type="number"
                        min="1"
                        step="1"
                        value={sec.steps}
                        onInput={(e) =>
                          updateSection(idx, {
                            steps: Math.max(1, parseNum((e.target as HTMLInputElement).value, 1)),
                          })
                        }
                        class={styles.numInput}
                      />
                    </div>
                  </div>
                  <DimensionRow
                    id={`swid-${sec.id}`}
                    label="Stair Width"
                    value={String(sec.width)}
                    unit={sec.widthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { width: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { widthUnit: u, width: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`riser-${sec.id}`}
                    label="Riser Height"
                    value={String(sec.riser)}
                    unit={sec.stairStepUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { riser: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { stairStepUnit: u, riser: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`tread-${sec.id}`}
                    label="Tread Run Depth"
                    value={String(sec.tread)}
                    unit={sec.stairStepUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { tread: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { stairStepUnit: u, tread: parseNum(v, 0) })
                    }
                  />
                  <DimensionRow
                    id={`plat-${sec.id}`}
                    label="Top Platform Depth (optional)"
                    value={String(sec.platformDepth)}
                    unit={sec.platformUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { platformDepth: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { platformUnit: u, platformDepth: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              <div class={styles.fieldRow}>
                <label class={styles.fieldLabel} for={`qty-${sec.id}`}>
                  <span>Quantity</span>
                </label>
                <div class={styles.inputGroup}>
                  <input
                    id={`qty-${sec.id}`}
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
        + Add Another Section to Project
      </button>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 1rem;">
        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Waste / Over-Excavation %</span>
          </span>
          <div class={styles.chipRow}>
            {WASTE_CHIPS.map((pct) => (
              <button
                key={pct}
                type="button"
                class={`${styles.chipBtn} ${state.wastePct === pct ? styles.chipBtnActive : ''}`}
                onClick={() => setState((prev) => ({ ...prev, wastePct: pct }))}
              >
                {pct}%
              </button>
            ))}
            <input
              id="concrete-waste-custom"
              name="concrete-waste-custom"
              aria-label="Custom waste percentage"
              type="number"
              min="0"
              max="50"
              value={state.wastePct}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  wastePct: parseNum((e.target as HTMLInputElement).value, 0),
                }))
              }
              class={styles.numInput}
              style="width: 68px; border: 1px solid var(--border-strong); border-radius: 6px; padding: 0.28rem 0.45rem;"
            />
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="concrete-density">
            <span>Unit Weight (Editable)</span>
            <span class={styles.fieldHint}>FHWA normal weight</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="concrete-density"
              type="number"
              min="80"
              step="any"
              value={state.densityInput}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  densityInput: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>
              {state.unitSystem === 'us' ? 'lb/ft³' : 'kg/m³'}
            </span>
          </div>
        </div>
      </div>

      <div style="margin-top: 1rem;">
        <ShapeTabs
          options={[
            { id: 'ready-mix', label: 'Ready-Mix & Bags' },
            { id: 'bags', label: 'Metric Bag Spec' },
            { id: 'site-mix', label: 'Site-Mix Volume' },
          ]}
          value={state.mixMode}
          onChange={(mixMode) => setState((prev) => ({ ...prev, mixMode }))}
          ariaLabel="Mix calculation breakdown"
        />

        {state.mixMode === 'bags' && (
          <div class={styles.fieldRow} style="margin-top: 0.75rem;">
            <label class={styles.fieldLabel} for="metric-bag-yield">
              <span>Metric Bag Yield (check bag label)</span>
              <span class={styles.fieldHint}>m³ per bag</span>
            </label>
            <div class={styles.inputGroup}>
              <input
                id="metric-bag-yield"
                type="number"
                min="0.005"
                step="0.001"
                value={state.metricBagYield}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    metricBagYield: (e.target as HTMLInputElement).value,
                  }))
                }
                class={styles.numInput}
              />
              <span class={styles.unitTag}>m³/bag</span>
            </div>
          </div>
        )}

        {state.mixMode === 'site-mix' && (
          <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 0.75rem;">
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="site-ratio">
                <span>Cement : Sand : Stone Ratio</span>
              </label>
              <select
                id="site-ratio"
                value={state.mixRatio}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    mixRatio: (e.target as HTMLSelectElement).value as ConcreteMixRatio,
                  }))
                }
                class={styles.fullSelect}
              >
                <option value="1:1.5:3">1 : 1.5 : 3 (by volume)</option>
                <option value="1:2:3">1 : 2 : 3 (by volume)</option>
                <option value="1:2:4">1 : 2 : 4 (by volume)</option>
              </select>
            </div>
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="dry-bulk">
                <span>Dry-to-Wet Bulk Factor</span>
                <span class={styles.fieldHint}>starting value</span>
              </label>
              <input
                id="dry-bulk"
                type="number"
                min="1"
                step="0.01"
                value={state.dryBulkFactor}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    dryBulkFactor: (e.target as HTMLInputElement).value,
                  }))
                }
                class={styles.numInput}
                style="border: 1px solid var(--border-strong); border-radius: 6px;"
              />
            </div>
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="cement-sack">
                <span>Cement Sack Volume (94 lb)</span>
                <span class={styles.fieldHint}>ft³ per sack</span>
              </label>
              <input
                id="cement-sack"
                type="number"
                min="0.1"
                step="0.01"
                value={state.cementSackCuFt}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    cementSackCuFt: (e.target as HTMLInputElement).value,
                  }))
                }
                class={styles.numInput}
                style="border: 1px solid var(--border-strong); border-radius: 6px;"
              />
            </div>
          </div>
        )}
      </div>

      <CostOptionalBox
        id="concrete-price"
        label={
          state.unitSystem === 'us'
            ? 'Local Ready-Mix Price per yd³'
            : 'Local Ready-Mix Price per m³'
        }
        unitLabel={state.unitSystem === 'us' ? '/ yd³' : '/ m³'}
        quantity={state.unitSystem === 'us' ? result.totalCuYd : result.totalCuM}
        quantityUnitLabel={state.unitSystem === 'us' ? 'yd³' : 'm³'}
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const metrics =
    state.mixMode === 'site-mix'
      ? [
          { label: 'Cement (94 lb sacks)', value: `${result.siteMix.cement94LbBags} sacks` },
          { label: 'Dry Sand Needed', value: `${formatNum(result.siteMix.sandCuFt, 1)} ft³` },
          { label: 'Coarse Gravel', value: `${formatNum(result.siteMix.gravelCuFt, 1)} ft³` },
          {
            label: 'Total Weight',
            value:
              state.unitSystem === 'us'
                ? `${formatNum(result.weightLb, 0)} lb`
                : `${formatNum(result.weightKg, 0)} kg`,
          },
        ]
      : state.unitSystem === 'metric'
        ? [
            { label: 'Cubic Meters', value: `${formatNum(result.totalCuM, 2)} m³` },
            { label: 'Metric Bags (custom)', value: `${result.bagsMetric} bags` },
            { label: 'Total Weight', value: `${formatNum(result.weightKg, 0)} kg` },
            { label: '80 lb (36.3 kg) Eq.', value: `${result.bags80Lb} bags` },
          ]
        : [
            { label: '80 lb Bags (0.60 ft³)', value: `${result.bags80Lb} bags` },
            { label: '60 lb Bags (0.45 ft³)', value: `${result.bags60Lb} bags` },
            { label: '50 lb / 40 lb Bags', value: `${result.bags50Lb} / ${result.bags40Lb}` },
            { label: 'Est. Weight', value: `${formatNum(result.weightLb, 0)} lb` },
          ];

  const blueprintCaption =
    activeSec.shape === 'stairs'
      ? `${activeSec.steps} steps × ${activeSec.tread} ${activeSec.stairStepUnit} tread × ${activeSec.riser} ${activeSec.stairStepUnit} rise`
      : activeSec.shape === 'column'
        ? `Ø ${activeSec.diameter} ${activeSec.diameterUnit} × ${activeSec.thickness} ${activeSec.thicknessUnit} (×${activeSec.quantity})`
        : `${activeSec.length} ${activeSec.lengthUnit} × ${activeSec.width} ${activeSec.widthUnit} × ${activeSec.thickness} ${activeSec.thicknessUnit}`;

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title={`Blueprint: ${activeSec.shape.toUpperCase()} (${state.sections.length} section${state.sections.length > 1 ? 's' : ''})`}
        scaleNote={blueprintCaption}
      >
        <svg viewBox="0 0 360 140" width="100%" height="136" role="img" aria-label="Concrete section schematic">
          {activeSec.shape === 'column' ? (
            <g>
              <ellipse cx="180" cy="34" rx="46" ry="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
              <path d="M134 34v72c0 7 21 12 46 12s46-5 46-12V34" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
              <path d="M134 34c0 7 21 12 46 12s46-5 46-12" fill="none" stroke="var(--primary)" stroke-width="1.5" />
              <text x="180" y="20" text-anchor="middle" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">
                Ø {activeSec.diameter} {activeSec.diameterUnit}
              </text>
              <text x="242" y="74" fill="var(--amber)" font-size="11" font-family="var(--font-mono)">
                H: {activeSec.thickness} {activeSec.thicknessUnit}
              </text>
            </g>
          ) : activeSec.shape === 'stairs' ? (
            <g>
              <polygon
                points="65,112 295,112 295,32 230,32 230,58 165,58 165,85 100,85 100,112"
                fill="var(--primary-soft)"
                stroke="var(--primary)"
                stroke-width="2"
              />
              <text x="180" y="130" text-anchor="middle" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">
                Solid Fill Stairs · {activeSec.steps} steps × n(n+1)/2
              </text>
              <text x="304" y="75" fill="var(--amber)" font-size="10.5" font-family="var(--font-mono)">
                R: {activeSec.riser}{activeSec.stairStepUnit}
              </text>
            </g>
          ) : (
            <g>
              <polygon
                points="70,48 250,48 295,28 115,28"
                fill="var(--primary-soft)"
                stroke="var(--primary)"
                stroke-width="2"
              />
              <polygon
                points="70,48 250,48 250,86 70,86"
                fill="var(--surface)"
                stroke="var(--primary)"
                stroke-width="2"
              />
              <polygon
                points="250,48 295,28 295,66 250,86"
                fill="var(--surface-muted)"
                stroke="var(--primary)"
                stroke-width="2"
              />
              <text x="160" y="106" text-anchor="middle" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">
                L: {activeSec.length} {activeSec.lengthUnit} × W: {activeSec.width} {activeSec.widthUnit}
              </text>
              <text x="305" y="54" fill="var(--amber)" font-size="11" font-family="var(--font-mono)">
                T: {activeSec.thickness} {activeSec.thicknessUnit}
              </text>
            </g>
          )}
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Total Concrete (incl. ${state.wastePct}% waste)`}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={metrics}
        stepProof={
          state.unitSystem === 'metric'
            ? `Net ${formatNum(result.netCuFt * 0.02831685, 3)} m³ + ${state.wastePct}% waste = ${formatNum(result.totalCuM, 3)} m³`
            : `Net ${formatNum(result.netCuFt, 2)} ft³ + ${state.wastePct}% waste = ${formatNum(result.totalCuFt, 2)} ft³`
        }
        disclaimer="Check soil bearing, vapor barrier, and local code thickness requirements before ordering."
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
      mobileSummaryLabel="Concrete Order"
      mobileSummaryValue={`${primaryStr} · ${result.bags80Lb} (80 lb)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
