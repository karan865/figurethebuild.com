import { useEffect, useState } from 'preact/hooks';
import {
  ASPHALT_MATERIALS,
  calculateAsphalt,
  createDefaultAsphaltSection,
  type AsphaltMaterialPreset,
  type AsphaltSectionInput,
  type AsphaltShape,
} from '@/lib/engines/asphalt-engine.ts';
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

interface AsphaltUiState {
  unitSystem: UnitSystem;
  material: AsphaltMaterialPreset;
  densityInput: string;
  sections: AsphaltSectionInput[];
  wastePct: number;
  includeBinder: boolean;
  binderPct: string;
  priceInput: string;
}

const SHAPE_OPTIONS: readonly { id: AsphaltShape; label: string }[] = [
  { id: 'rectangle', label: 'Rectangle' },
  { id: 'circle', label: 'Circle / Turn' },
  { id: 'triangle', label: 'Triangle Flare' },
];

function getInitialState(): AsphaltUiState {
  return {
    unitSystem: 'us',
    material: 'hma',
    densityInput: '148',
    sections: [createDefaultAsphaltSection('pave-1', 'Driveway Section')],
    wastePct: 5,
    includeBinder: false,
    binderPct: '5',
    priceInput: '',
  };
}

export function AsphaltCalculator() {
  const [state, setState] = useState<AsphaltUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<AsphaltUiState>(window.location.search);
    if (shared && Array.isArray(shared.sections) && shared.sections.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const densityPcf =
    state.unitSystem === 'us'
      ? parseNum(state.densityInput, 148)
      : kgPerCuMToLbPerCuFt(parseNum(state.densityInput, 2370.7));

  const result = calculateAsphalt({
    sections: state.sections,
    densityLbPerCuFt: densityPcf,
    wastePct: state.wastePct,
    includeBinder: state.includeBinder,
    binderPct: parseNum(state.binderPct, 5),
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const thickTarget: LengthUnit = nextSys === 'us' ? 'in' : 'mm';

    const convertedSections = state.sections.map((s) => ({
      ...s,
      length: convertLength(s.length, s.lengthUnit, lenTarget, 3),
      lengthUnit: lenTarget,
      width: convertLength(s.width, s.widthUnit, lenTarget, 3),
      widthUnit: lenTarget,
      diameter: convertLength(s.diameter, s.diameterUnit, lenTarget, 3),
      diameterUnit: lenTarget,
      thickness: convertLength(s.thickness, s.thicknessUnit, thickTarget, 1),
      thicknessUnit: thickTarget,
    }));

    const cur = parseNum(state.densityInput, nextSys === 'metric' ? 148 : 2370.7);
    const nextDens =
      nextSys === 'metric'
        ? roundClean(lbPerCuFtToKgPerCuM(cur), 1)
        : roundClean(kgPerCuMToLbPerCuFt(cur), 1);

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      sections: convertedSections,
      densityInput: String(nextDens),
    }));
  }

  function handleMaterialChange(mat: AsphaltMaterialPreset) {
    const basePcf = ASPHALT_MATERIALS[mat].densityLbPerCuFt;
    const val =
      state.unitSystem === 'us' ? basePcf : roundClean(lbPerCuFtToKgPerCuM(basePcf), 1);
    setState((prev) => ({ ...prev, material: mat, densityInput: String(val) }));
  }

  function updateSection(idx: number, patch: Partial<AsphaltSectionInput>) {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  }

  function addSection() {
    const n = state.sections.length + 1;
    const sec = createDefaultAsphaltSection(`pave-${Date.now()}`, `Area ${n}`);
    sec.length = state.unitSystem === 'us' ? 20 : 6;
    sec.width = state.unitSystem === 'us' ? 12 : 4;
    sec.lengthUnit = state.unitSystem === 'us' ? 'ft' : 'm';
    sec.widthUnit = state.unitSystem === 'us' ? 'ft' : 'm';
    sec.thickness = state.unitSystem === 'us' ? 2 : 50;
    sec.thicknessUnit = state.unitSystem === 'us' ? 'in' : 'mm';
    setState((prev) => ({ ...prev, sections: [...prev.sections, sec] }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];
  const active = state.sections[0];

  const primaryStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.shortTons, 2)} tons`
      : `${formatNum(result.metricTonnes, 2)} tonnes`;

  const sublineStr =
    state.unitSystem === 'us'
      ? `Suggest order: ${formatNum(result.suggestedOrderTons, 1)} short tons · ${formatNum(result.metricTonnes, 2)} t · ${formatNum(result.totalCuYd, 2)} yd³`
      : `${formatNum(result.shortTons, 2)} short tons · ${formatNum(result.totalCuM, 2)} m³`;

  const summaryText = [
    `Asphalt Takeoff (${ASPHALT_MATERIALS[state.material].label}, +${state.wastePct}% waste)`,
    `Paved Area: ${formatNum(result.netAreaSqFt, 1)} ft²`,
    `Compacted Weight: ${formatNum(result.shortTons, 2)} short tons (${formatNum(result.metricTonnes, 2)} metric tonnes)`,
    `Order Suggestion (0.5 t step): ${formatNum(result.suggestedOrderTons, 1)} tons`,
    state.includeBinder
      ? `Est. Liquid Binder (${state.binderPct}%): ${formatNum(result.binderShortTons, 2)} tons`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const metrics = [
    { label: 'Paved Area', value: `${formatNum(result.netAreaSqFt, 1)} ft²` },
    { label: 'Compacted Volume', value: `${formatNum(result.totalCuYd, 2)} yd³` },
    { label: 'Coverage / Ton', value: `${formatNum(result.sqFtPerTon, 1)} ft²/t` },
    state.includeBinder
      ? { label: `Binder (${state.binderPct}%)`, value: `${formatNum(result.binderShortTons, 2)} t` }
      : { label: 'Unit Yield', value: `${formatNum(result.tonsPerCuYd, 2)} t/yd³` },
  ];

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={SHAPE_OPTIONS}
          value={active.shape}
          onChange={(shape) => updateSection(0, { shape })}
          ariaLabel="Asphalt area shape"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-bottom: 0.9rem;">
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="asphalt-material">
            <span>Mix Type Preset</span>
          </label>
          <select
            id="asphalt-material"
            value={state.material}
            onChange={(e) =>
              handleMaterialChange((e.target as HTMLSelectElement).value as AsphaltMaterialPreset)
            }
            class={styles.fullSelect}
          >
            {Object.values(ASPHALT_MATERIALS).map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="asphalt-density">
            <span>Compacted Density</span>
            <span class={styles.fieldHint}>Editable</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="asphalt-density"
              type="number"
              min="50"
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
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'lb/ft³' : 'kg/m³'}</span>
          </div>
        </div>
      </div>

      <div class={styles.sectionList}>
        {state.sections.map((sec, idx) => (
          <div key={sec.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>{sec.label}</span>
              <div class={styles.chipRow}>
                <select
                  id={`ashape-${sec.id}`}
                  name={`ashape-${sec.id}`}
                  aria-label={`${sec.label} shape`}
                  value={sec.shape}
                  onChange={(e) =>
                    updateSection(idx, {
                      shape: (e.target as HTMLSelectElement).value as AsphaltShape,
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
              {sec.shape === 'circle' ? (
                <DimensionRow
                  id={`adia-${sec.id}`}
                  label="Diameter"
                  value={String(sec.diameter)}
                  unit={sec.diameterUnit}
                  units={lenUnits}
                  onValueChange={(v) => updateSection(idx, { diameter: parseNum(v, 0) })}
                  onUnitChange={(u, v) =>
                    updateSection(idx, { diameterUnit: u, diameter: parseNum(v, 0) })
                  }
                />
              ) : (
                <>
                  <DimensionRow
                    id={`alen-${sec.id}`}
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
                    id={`awid-${sec.id}`}
                    label={sec.shape === 'triangle' ? 'Height' : 'Width'}
                    value={String(sec.width)}
                    unit={sec.widthUnit}
                    units={lenUnits}
                    onValueChange={(v) => updateSection(idx, { width: parseNum(v, 0) })}
                    onUnitChange={(u, v) =>
                      updateSection(idx, { widthUnit: u, width: parseNum(v, 0) })
                    }
                  />
                </>
              )}

              <DimensionRow
                id={`athk-${sec.id}`}
                label="Compacted Thickness"
                value={String(sec.thickness)}
                unit={sec.thicknessUnit}
                units={lenUnits}
                onValueChange={(v) => updateSection(idx, { thickness: parseNum(v, 0) })}
                onUnitChange={(u, v) =>
                  updateSection(idx, { thicknessUnit: u, thickness: parseNum(v, 0) })
                }
              />

              <div class={styles.fieldRow}>
                <label class={styles.fieldLabel} for={`aqty-${sec.id}`}>
                  <span>Count</span>
                </label>
                <div class={styles.inputGroup}>
                  <input
                    id={`aqty-${sec.id}`}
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
        + Add Paving Area or Apron
      </button>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 1rem;">
        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Edge / Taper Allowance %</span>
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

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="binder-toggle">
            <span>Bitumen Binder Breakdown</span>
          </label>
          <div class={styles.chipRow}>
            <button
              id="binder-toggle"
              type="button"
              class={`${styles.chipBtn} ${state.includeBinder ? styles.chipBtnActive : ''}`}
              onClick={() =>
                setState((prev) => ({ ...prev, includeBinder: !prev.includeBinder }))
              }
            >
              {state.includeBinder ? 'Shown' : 'Hidden'}
            </button>
            {state.includeBinder && (
              <input
                id="binder-pct"
                name="binder-pct"
                aria-label="Binder percentage by weight"
                type="number"
                min="2"
                max="12"
                step="any"
                value={state.binderPct}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    binderPct: (e.target as HTMLInputElement).value,
                  }))
                }
                class={styles.numInput}
                style="width: 72px; border: 1px solid var(--border-strong); border-radius: 6px; padding: 0.28rem 0.45rem;"
              />
            )}
          </div>
        </div>
      </div>

      <CostOptionalBox
        id="asphalt-price"
        label={
          state.unitSystem === 'us'
            ? 'Local Asphalt Plant Price per Short Ton'
            : 'Local Asphalt Plant Price per Metric Tonne'
        }
        unitLabel={state.unitSystem === 'us' ? '/ ton' : '/ tonne'}
        quantity={state.unitSystem === 'us' ? result.shortTons : result.metricTonnes}
        quantityUnitLabel={state.unitSystem === 'us' ? 'tons' : 'tonnes'}
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Pavement Cross-Section"
        scaleNote={`${active.thickness} ${active.thicknessUnit} compacted lift @ ${state.densityInput} ${state.unitSystem === 'us' ? 'lb/ft³' : 'kg/m³'}`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Asphalt lift over aggregate base diagram">
          <rect x="30" y="28" width="245" height="32" fill="var(--ink)" opacity="0.88" rx="2" />
          <rect x="30" y="60" width="245" height="32" fill="var(--surface-muted)" stroke="var(--border-strong)" />
          <line x1="30" y1="92" x2="275" y2="92" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="152" y="48" text-anchor="middle" fill="#F8FAFC" font-size="11" font-family="var(--font-mono)">
            Compacted Surface: {active.thickness} {active.thicknessUnit}
          </text>
          <text x="152" y="80" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">
            Crushed Aggregate Base (separate tool)
          </text>
          <text x="285" y="48" fill="var(--primary)" font-size="10.5" font-family="var(--font-mono)">
            {formatNum(result.tonsPerCuYd, 2)} t/yd³
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Estimated Asphalt (${ASPHALT_MATERIALS[state.material].label})`}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={metrics}
        stepProof={`${formatNum(result.netAreaSqFt, 0)} ft² × depth → ${formatNum(result.totalCuFt, 1)} ft³ × ${formatNum(densityPcf, 1)} lb/ft³`}
        disclaimer={ASPHALT_MATERIALS[state.material].note}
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
      mobileSummaryLabel="Asphalt Weight"
      mobileSummaryValue={`${primaryStr} (order ${formatNum(result.suggestedOrderTons, 1)} t)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
