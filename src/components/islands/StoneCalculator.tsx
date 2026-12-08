import { useEffect, useState } from 'preact/hooks';
import {
  calculateStone,
  createDefaultStoneSection,
  STONE_PRESETS,
  type StonePresetId,
  type StoneSectionInput,
  type StoneShape,
} from '@/lib/engines/stone-engine.ts';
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

interface StoneUiState {
  unitSystem: UnitSystem;
  preset: StonePresetId;
  tonsPerCuYdInput: string;
  sections: StoneSectionInput[];
  wastePct: number;
  priceInput: string;
}

const SHAPE_OPTIONS: readonly { id: StoneShape; label: string }[] = [
  { id: 'rectangle', label: 'Rectangle' },
  { id: 'circle', label: 'Circle' },
  { id: 'triangle', label: 'Triangle' },
];

function getInitialState(): StoneUiState {
  return {
    unitSystem: 'us',
    preset: 'stone-57',
    tonsPerCuYdInput: '1.4',
    sections: [createDefaultStoneSection('stone-1', 'Aggregate Area')],
    wastePct: 10,
    priceInput: '',
  };
}

export function StoneCalculator() {
  const [state, setState] = useState<StoneUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<StoneUiState>(window.location.search);
    if (shared && Array.isArray(shared.sections) && shared.sections.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const tonsPerYd =
    state.unitSystem === 'us'
      ? parseNum(state.tonsPerCuYdInput, 1.4)
      : parseNum(state.tonsPerCuYdInput, 1.66) * (0.764555 / 0.907185);

  const particleMaxIn = STONE_PRESETS[state.preset]?.typicalParticleMaxIn ?? 1.0;

  const result = calculateStone({
    sections: state.sections,
    tonsPerCuYd: tonsPerYd,
    wastePct: state.wastePct,
    particleMaxIn,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    const depTarget: LengthUnit = nextSys === 'us' ? 'in' : 'cm';

    const cur = parseNum(state.tonsPerCuYdInput, nextSys === 'metric' ? 1.4 : 1.66);
    const nextVal =
      nextSys === 'metric'
        ? roundClean(cur * (0.907185 / 0.764555), 2)
        : roundClean(cur / (0.907185 / 0.764555), 2);

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      tonsPerCuYdInput: String(nextVal),
      sections: prev.sections.map((s) => ({
        ...s,
        length: convertLength(s.length, s.lengthUnit, lenTarget, 3),
        lengthUnit: lenTarget,
        width: convertLength(s.width, s.widthUnit, lenTarget, 3),
        widthUnit: lenTarget,
        diameter: convertLength(s.diameter, s.diameterUnit, lenTarget, 3),
        diameterUnit: lenTarget,
        depth: convertLength(s.depth, s.depthUnit, depTarget, 1),
        depthUnit: depTarget,
      })),
    }));
  }

  function handlePresetChange(preset: StonePresetId) {
    const tYd = STONE_PRESETS[preset].tonsPerCuYd;
    const val =
      state.unitSystem === 'us' ? tYd : roundClean(tYd * (0.907185 / 0.764555), 2);
    setState((prev) => ({ ...prev, preset, tonsPerCuYdInput: String(val) }));
  }

  function updateSection(idx: number, patch: Partial<StoneSectionInput>) {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  }

  function addSection() {
    const sec = createDefaultStoneSection(`stone-${Date.now()}`, `Zone ${state.sections.length + 1}`);
    if (state.unitSystem === 'metric') {
      sec.length = 6;
      sec.lengthUnit = 'm';
      sec.width = 3;
      sec.widthUnit = 'm';
      sec.depth = 10;
      sec.depthUnit = 'cm';
    }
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
      ? `Suggest order: ${formatNum(result.suggestedOrderTons, 1)} tons · ${formatNum(result.totalCuYd, 2)} yd³ · ${formatNum(result.metricTonnes, 2)} t`
      : `${formatNum(result.shortTons, 2)} short tons · ${formatNum(result.totalCuM, 2)} m³`;

  const summaryText = [
    `Stone / Gravel Takeoff (${STONE_PRESETS[state.preset].label})`,
    `Area: ${formatNum(result.areaSqFt, 1)} ft² | Volume: ${formatNum(result.totalCuYd, 2)} yd³ (${formatNum(result.totalCuM, 2)} m³)`,
    `Weight: ${formatNum(result.shortTons, 2)} short tons (Order ${formatNum(result.suggestedOrderTons, 1)} t) | ${formatNum(result.metricTonnes, 2)} tonnes`,
    `50 lb Bags Equivalent: ${result.bags50Lb}`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={SHAPE_OPTIONS}
          value={active.shape}
          onChange={(shape) => updateSection(0, { shape })}
          ariaLabel="Stone area shape"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-bottom: 0.9rem;">
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="stone-preset">
            <span>Aggregate Type</span>
          </label>
          <select
            id="stone-preset"
            value={state.preset}
            onChange={(e) =>
              handlePresetChange((e.target as HTMLSelectElement).value as StonePresetId)
            }
            class={styles.fullSelect}
          >
            {Object.values(STONE_PRESETS).map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="stone-dens">
            <span>Quarry Weight (Editable)</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="stone-dens"
              type="number"
              min="0.3"
              step="any"
              value={state.tonsPerCuYdInput}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  preset: 'custom',
                  tonsPerCuYdInput: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'tons/yd³' : 't/m³'}</span>
          </div>
        </div>
      </div>

      <div class={styles.sectionList}>
        {state.sections.map((sec, idx) => (
          <div key={sec.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>{sec.label}</span>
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

            <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
              {sec.shape === 'circle' ? (
                <DimensionRow
                  id={`st-dia-${sec.id}`}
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
                    id={`st-len-${sec.id}`}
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
                    id={`st-wid-${sec.id}`}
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
                id={`st-dep-${sec.id}`}
                label="Stone Depth"
                value={String(sec.depth)}
                unit={sec.depthUnit}
                units={lenUnits}
                onValueChange={(v) => updateSection(idx, { depth: parseNum(v, 0) })}
                onUnitChange={(u, v) =>
                  updateSection(idx, { depthUnit: u, depth: parseNum(v, 0) })
                }
              />

              <div class={styles.fieldRow}>
                <label class={styles.fieldLabel} for={`st-qty-${sec.id}`}>
                  <span>Count</span>
                </label>
                <div class={styles.inputGroup}>
                  <input
                    id={`st-qty-${sec.id}`}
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
        + Add Another Driveway or Bed
      </button>

      <div class={styles.fieldRow} style="margin-top: 0.9rem;">
        <span class={styles.fieldLabel}>
          <span>Compaction / Grade Variance %</span>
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
        id="stone-price"
        label={
          state.unitSystem === 'us'
            ? 'Local Quarry Price per Short Ton'
            : 'Local Quarry Price per Metric Tonne'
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
        title={`Aggregate Layer: ${STONE_PRESETS[state.preset].label}`}
        scaleNote={`${active.depth} ${active.depthUnit} depth · ${formatNum(tonsPerYd, 2)} t/yd³`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Crushed aggregate layer diagram">
          <rect x="35" y="34" width="290" height="44" fill="var(--surface-muted)" stroke="var(--primary)" stroke-width="2" />
          <circle cx="80" cy="56" r="8" fill="var(--primary-soft)" stroke="var(--primary)" />
          <circle cx="120" cy="52" r="10" fill="var(--primary-soft)" stroke="var(--primary)" />
          <circle cx="165" cy="58" r="9" fill="var(--primary-soft)" stroke="var(--primary)" />
          <circle cx="215" cy="54" r="11" fill="var(--primary-soft)" stroke="var(--primary)" />
          <circle cx="268" cy="57" r="8" fill="var(--primary-soft)" stroke="var(--primary)" />
          <line x1="35" y1="84" x2="325" y2="84" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="180" y="108" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            Depth {active.depth} {active.depthUnit} over geotextile / compacted subgrade
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Estimated Weight (${STONE_PRESETS[state.preset].label})`}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          { label: 'Volume (yd³)', value: `${formatNum(result.totalCuYd, 2)} yd³` },
          { label: 'Coverage / Ton', value: `${formatNum(result.sqFtPerTon, 1)} ft²/t` },
          { label: '50 lb Bags', value: `${result.bags50Lb} bags` },
          { label: 'Total Weight (lb)', value: `${formatNum(result.weightLb, 0)} lb` },
        ]}
        disclaimer={
          result.depthBelowMinRule
            ? `Notice: Depth is under 1.5× the ~${particleMaxIn}" stone size for this preset; a layer this thin may leave gaps over soil or fabric.`
            : 'Presets are editable starting values; rock weight varies by quarry and moisture, so check the scale ticket.'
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
      mobileSummaryLabel="Stone Weight"
      mobileSummaryValue={`${primaryStr} (order ${formatNum(result.suggestedOrderTons, 1)} t)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
