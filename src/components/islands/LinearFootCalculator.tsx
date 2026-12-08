import { useEffect, useState } from 'preact/hooks';
import {
  calculateLinearFoot,
  DRESSED_WIDTH_PRESETS,
  type LinearFootMode,
  type LinearRunRow,
} from '@/lib/engines/linear-foot-engine.ts';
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

interface LinearUiState {
  unitSystem: UnitSystem;
  mode: LinearFootMode;
  rows: LinearRunRow[];
  areaValue: number;
  areaUnit: 'sqFt' | 'sqM';
  linearInputFt: number;
  widthPresetId: string;
  actualWidthIn: string;
  gapIn: string;
  wastePct: number;
  stockBoardLengthFt: number;
  pricePerLfInput: string;
}

function getInitialState(): LinearUiState {
  return {
    unitSystem: 'us',
    mode: 'area-to-lf',
    rows: [
      { id: 'r1', label: 'Run 1', quantity: 4, length: 12, unit: 'ft' },
      { id: 'r2', label: 'Run 2', quantity: 2, length: 96, unit: 'in' },
    ],
    areaValue: 100,
    areaUnit: 'sqFt',
    linearInputFt: 200,
    widthPresetId: '1x6',
    actualWidthIn: '5.5',
    gapIn: '0',
    wastePct: 10,
    stockBoardLengthFt: 12,
    pricePerLfInput: '',
  };
}

export function LinearFootCalculator() {
  const [state, setState] = useState<LinearUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<LinearUiState>(window.location.search);
    if (shared && typeof shared.mode === 'string') {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const actualWidthIn =
    state.unitSystem === 'us'
      ? parseNum(state.actualWidthIn, 5.5)
      : parseNum(state.actualWidthIn, 140) / 25.4;

  const gapIn =
    state.unitSystem === 'us' ? parseNum(state.gapIn, 0) : parseNum(state.gapIn, 0) / 25.4;

  const result = calculateLinearFoot({
    mode: state.mode,
    rows: state.rows,
    areaValue: state.areaValue,
    areaUnit: state.areaUnit,
    linearInputFt: state.linearInputFt,
    actualWidthIn,
    gapIn,
    wastePct: state.wastePct,
    stockBoardLengthFt: state.stockBoardLengthFt,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';

    const curW = parseNum(state.actualWidthIn, nextSys === 'metric' ? 5.5 : 139.7);
    const nextW =
      nextSys === 'metric' ? roundClean(curW * 25.4, 1) : roundClean(curW / 25.4, 3);

    const curGap = parseNum(state.gapIn, 0);
    const nextGap =
      nextSys === 'metric' ? roundClean(curGap * 25.4, 1) : roundClean(curGap / 25.4, 3);

    const nextArea =
      nextSys === 'metric' && state.areaUnit === 'sqFt'
        ? roundClean(state.areaValue / SQFT_PER_SQM, 2)
        : nextSys === 'us' && state.areaUnit === 'sqM'
          ? roundClean(state.areaValue * SQFT_PER_SQM, 1)
          : state.areaValue;

    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      actualWidthIn: String(nextW),
      gapIn: String(nextGap),
      areaValue: nextArea,
      areaUnit: nextSys === 'metric' ? 'sqM' : 'sqFt',
      rows: prev.rows.map((r) => ({
        ...r,
        length: convertLength(r.length, r.unit, lenTarget, 3),
        unit: lenTarget,
      })),
    }));
  }

  function handleWidthPreset(presetId: string) {
    const preset = DRESSED_WIDTH_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const wVal =
      state.unitSystem === 'us'
        ? preset.actualWidthIn
        : roundClean(preset.actualWidthIn * 25.4, 1);
    const gVal =
      state.unitSystem === 'us' ? preset.defaultGapIn : roundClean(preset.defaultGapIn * 25.4, 1);
    setState((prev) => ({
      ...prev,
      widthPresetId: presetId,
      actualWidthIn: String(wVal),
      gapIn: String(gVal),
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const primaryStr =
    state.unitSystem === 'us'
      ? `${formatNum(result.totalLinearFt, 1)} LF`
      : `${formatNum(result.totalMeters, 2)} m`;

  const sublineStr =
    state.unitSystem === 'us'
      ? `Net ${formatNum(result.netLinearFt, 1)} LF · ${result.stockBoardsCount} × ${state.stockBoardLengthFt}-ft stock boards`
      : `${formatNum(result.totalLinearFt, 1)} LF · ${formatNum(result.equivalentAreaSqM, 2)} m²`;

  const summaryText = [
    `Linear Foot Takeoff (${state.mode}, +${state.wastePct}% waste)`,
    `Net Linear Feet: ${formatNum(result.netLinearFt, 2)} LF | Total w/ Waste: ${formatNum(result.totalLinearFt, 2)} LF (${formatNum(result.totalMeters, 2)} m)`,
    `Actual Coverage Width: ${result.effectiveCoverageWidthIn}" | Area Equivalent: ${formatNum(result.equivalentAreaSqFt, 1)} ft²`,
    `Suggested Stock (${state.stockBoardLengthFt} ft boards): ${result.stockBoardsCount} boards`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: 'area-to-lf', label: 'Sq Ft → Linear Ft' },
            { id: 'sum-runs', label: 'Add Multi-Unit Runs' },
            { id: 'lf-to-area', label: 'Linear Ft → Sq Ft' },
          ]}
          value={state.mode}
          onChange={(mode) => setState((prev) => ({ ...prev, mode }))}
          ariaLabel="Linear foot calculation mode"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      {state.mode === 'sum-runs' && (
        <div style="margin-bottom: 0.9rem;">
          <div class={styles.sectionList}>
            {state.rows.map((r, idx) => (
              <div key={r.id} class={styles.sectionCard}>
                <div class={styles.sectionCardHeader}>
                  <span>{r.label}</span>
                  {state.rows.length > 1 && (
                    <button
                      type="button"
                      class={styles.smallBtn}
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          rows: prev.rows.filter((_, i) => i !== idx),
                        }))
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
                  <DimensionRow
                    id={`lf-len-${r.id}`}
                    label="Length"
                    value={String(r.length)}
                    unit={r.unit}
                    units={lenUnits}
                    onValueChange={(v) =>
                      setState((prev) => ({
                        ...prev,
                        rows: prev.rows.map((item, i) =>
                          i === idx ? { ...item, length: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                    onUnitChange={(u, v) =>
                      setState((prev) => ({
                        ...prev,
                        rows: prev.rows.map((item, i) =>
                          i === idx ? { ...item, unit: u, length: parseNum(v, 0) } : item,
                        ),
                      }))
                    }
                  />
                  <div class={styles.fieldRow}>
                    <label class={styles.fieldLabel} for={`lf-q-${r.id}`}>
                      <span>Quantity</span>
                    </label>
                    <input
                      id={`lf-q-${r.id}`}
                      type="number"
                      min="1"
                      step="1"
                      value={r.quantity}
                      onInput={(e) =>
                        setState((prev) => ({
                          ...prev,
                          rows: prev.rows.map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  quantity: parseNum((e.target as HTMLInputElement).value, 1),
                                }
                              : item,
                          ),
                        }))
                      }
                      class={styles.numInput}
                      style="border: 1px solid var(--border-strong); border-radius: 6px;"
                    />
                  </div>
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
                rows: [
                  ...prev.rows,
                  {
                    id: `r-${Date.now()}`,
                    label: `Run ${prev.rows.length + 1}`,
                    quantity: 1,
                    length: prev.unitSystem === 'us' ? 8 : 2.4,
                    unit: prev.unitSystem === 'us' ? 'ft' : 'm',
                  },
                ],
              }))
            }
          >
            + Add Another Run Length
          </button>
        </div>
      )}

      {state.mode === 'area-to-lf' && (
        <div class={styles.fieldRow} style="margin-bottom: 0.9rem;">
          <label class={styles.fieldLabel} for="lf-area">
            <span>Target Surface Area</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="lf-area"
              type="number"
              min="0"
              step="any"
              value={state.areaValue}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  areaValue: parseNum((e.target as HTMLInputElement).value, 0),
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.areaUnit === 'sqFt' ? 'ft²' : 'm²'}</span>
          </div>
        </div>
      )}

      {state.mode === 'lf-to-area' && (
        <div class={styles.fieldRow} style="margin-bottom: 0.9rem;">
          <label class={styles.fieldLabel} for="lf-in">
            <span>Linear Feet of Material</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="lf-in"
              type="number"
              min="0"
              step="any"
              value={state.linearInputFt}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  linearInputFt: parseNum((e.target as HTMLInputElement).value, 0),
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>LF</span>
          </div>
        </div>
      )}

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="lf-wpreset">
            <span>Board / Material Width Preset</span>
          </label>
          <select
            id="lf-wpreset"
            value={state.widthPresetId}
            onChange={(e) => handleWidthPreset((e.target as HTMLSelectElement).value)}
            class={styles.fullSelect}
          >
            {DRESSED_WIDTH_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="lf-actw">
            <span>Actual Dressed Width</span>
            <span class={styles.fieldHint}>Not nominal</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="lf-actw"
              type="number"
              min="0.25"
              step="any"
              value={state.actualWidthIn}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  widthPresetId: 'custom',
                  actualWidthIn: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'in' : 'mm'}</span>
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="lf-gap">
            <span>Board-to-Board Gap (Decking)</span>
          </label>
          <div class={styles.inputGroup}>
            <input
              id="lf-gap"
              type="number"
              min="0"
              step="any"
              value={state.gapIn}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  gapIn: (e.target as HTMLInputElement).value,
                }))
              }
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{state.unitSystem === 'us' ? 'in' : 'mm'}</span>
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="lf-stock">
            <span>Stock Board Length</span>
          </label>
          <select
            id="lf-stock"
            value={state.stockBoardLengthFt}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                stockBoardLengthFt: parseNum((e.target as HTMLSelectElement).value, 12),
              }))
            }
            class={styles.fullSelect}
          >
            <option value={8}>8 ft boards</option>
            <option value={10}>10 ft boards</option>
            <option value={12}>12 ft boards</option>
            <option value={16}>16 ft boards</option>
          </select>
        </div>
      </div>

      <div class={styles.fieldRow} style="margin-top: 0.85rem;">
        <span class={styles.fieldLabel}>
          <span>End-Cut Waste %</span>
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
        id="lf-price"
        label="Supplier Price per Linear Foot"
        unitLabel="/ LF"
        quantity={result.totalLinearFt}
        quantityUnitLabel="LF"
        priceInput={state.pricePerLfInput}
        onPriceChange={(pricePerLfInput) => setState((prev) => ({ ...prev, pricePerLfInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Dressed Board Coverage Strip"
        scaleNote={`Effective width ${result.effectiveCoverageWidthIn}" (${state.actualWidthIn} + ${state.gapIn} gap)`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Board width and linear foot coverage schematic">
          <rect x="35" y="24" width="290" height="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
          <rect x="35" y="50" width="290" height="22" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
          <rect x="35" y="76" width="290" height="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
          <text x="180" y="39" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            Board 1 (actual {state.actualWidthIn} {state.unitSystem === 'us' ? 'in' : 'mm'})
          </text>
          <text x="180" y="65" text-anchor="middle" fill="var(--amber)" font-size="10.5" font-family="var(--font-mono)">
            Gap: {state.gapIn} {state.unitSystem === 'us' ? 'in' : 'mm'} · Area = {formatNum(result.equivalentAreaSqFt, 1)} ft²
          </text>
          <text x="180" y="118" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">
            Net {formatNum(result.netLinearFt, 1)} LF + {state.wastePct}% waste = {formatNum(result.totalLinearFt, 1)} LF
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Total Linear Length (incl. ${state.wastePct}% waste)`}
        primaryValue={primaryStr}
        subline={sublineStr}
        metrics={[
          { label: 'Equivalent Area', value: `${formatNum(result.equivalentAreaSqFt, 1)} ft²` },
          { label: 'Meters / Yards', value: `${formatNum(result.totalMeters, 2)} m / ${formatNum(result.totalYards, 1)} yd` },
          { label: `${state.stockBoardLengthFt}-ft Boards`, value: `${result.stockBoardsCount} pcs` },
          { label: 'Total Inches', value: `${formatNum(result.totalInches, 0)} in` },
        ]}
        stepProof={
          state.mode === 'area-to-lf'
            ? `${formatNum(result.equivalentAreaSqFt, 1)} ft² ÷ (${result.effectiveCoverageWidthIn}" ÷ 12) = ${formatNum(result.netLinearFt, 2)} LF net`
            : `Summed net length = ${formatNum(result.netLinearFt, 2)} LF (${formatNum(result.totalMeters, 2)} m w/ waste)`
        }
        disclaimer="Stock board count divides total LF by board length; complex miter cuts or fixed joist bays may require extra drop allowance."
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
      mobileSummaryLabel="Linear Feet"
      mobileSummaryValue={`${primaryStr} (${result.stockBoardsCount} boards)`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
