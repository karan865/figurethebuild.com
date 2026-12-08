import { useEffect, useState } from 'preact/hooks';
import {
  calculateStuds,
  type StudLumberSize,
  type WallSegmentInput,
} from '@/lib/engines/stud-engine.ts';
import {
  convertLength,
  formatInchesToEighths,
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

interface StudUiState {
  unitSystem: UnitSystem;
  walls: WallSegmentInput[];
  heightMode: '8ft' | '9ft' | '10ft' | '12ft' | 'custom';
  customHeight: number;
  customHeightUnit: LengthUnit;
  spacingPreset: '16in' | '24in' | '400mm' | '600mm';
  lumberSize: StudLumberSize;
  doubleTopPlate: boolean;
  corners: number;
  tJunctions: number;
  doors: number;
  windows: number;
  plateStockLengthFt: number;
  wastePct: number;
  pricePerStudInput: string;
}

function getInitialState(): StudUiState {
  return {
    unitSystem: 'us',
    walls: [{ id: 'w1', label: 'Wall Run 1', length: 40, unit: 'ft' }],
    heightMode: '8ft',
    customHeight: 8,
    customHeightUnit: 'ft',
    spacingPreset: '16in',
    lumberSize: '2x4',
    doubleTopPlate: true,
    corners: 2,
    tJunctions: 1,
    doors: 1,
    windows: 2,
    plateStockLengthFt: 16,
    wastePct: 10,
    pricePerStudInput: '',
  };
}

export function StudCalculator() {
  const [state, setState] = useState<StudUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<StudUiState>(window.location.search);
    if (shared && Array.isArray(shared.walls) && shared.walls.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const spacingMap: Record<StudUiState['spacingPreset'], { val: number; unit: LengthUnit }> = {
    '16in': { val: 16, unit: 'in' },
    '24in': { val: 24, unit: 'in' },
    '400mm': { val: 400, unit: 'mm' },
    '600mm': { val: 600, unit: 'mm' },
  };
  const sp = spacingMap[state.spacingPreset];

  const result = calculateStuds({
    walls: state.walls,
    heightMode: state.heightMode,
    customHeight: state.customHeight,
    customHeightUnit: state.customHeightUnit,
    spacing: sp.val,
    spacingUnit: sp.unit,
    lumberSize: state.lumberSize,
    doubleTopPlate: state.doubleTopPlate,
    corners: state.corners,
    tJunctions: state.tJunctions,
    doors: state.doors,
    windows: state.windows,
    plateStockLengthFt: state.plateStockLengthFt,
    wastePct: state.wastePct,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      spacingPreset:
        nextSys === 'metric'
          ? prev.spacingPreset === '24in'
            ? '600mm'
            : '400mm'
          : prev.spacingPreset === '600mm'
            ? '24in'
            : '16in',
      customHeight: convertLength(prev.customHeight, prev.customHeightUnit, lenTarget, 3),
      customHeightUnit: lenTarget,
      walls: prev.walls.map((w) => ({
        ...w,
        length: convertLength(w.length, w.unit, lenTarget, 3),
        unit: lenTarget,
      })),
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const summaryText = [
    `Wall Framing Takeoff (${state.lumberSize}, ${state.spacingPreset}, ${state.doubleTopPlate ? 'Double Top Plate' : 'Single Top Plate'})`,
    `Total Wall Length: ${formatNum(result.totalWallLengthFt, 1)} LF | Gross Area: ${formatNum(result.grossWallAreaSqFt, 0)} ft²`,
    `Studs: ${result.fieldStuds} field + ${result.cornerStuds} corners + ${result.tStuds} T-walls + ${result.openingStuds} openings + ${result.wasteStuds} waste = ${result.totalStuds} studs`,
    `Top/Bottom Plates: ${formatNum(result.plateLinearFt, 0)} LF (${result.plateBoards} × ${state.plateStockLengthFt}-ft boards)`,
    `Headers (double-ply rough allowance): ${result.headerBoards} boards`,
  ].join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <ShapeTabs
          options={[
            { id: '2x4', label: '2×4 Framing' },
            { id: '2x6', label: '2×6 Framing' },
          ]}
          value={state.lumberSize}
          onChange={(lumberSize) => setState((prev) => ({ ...prev, lumberSize }))}
          ariaLabel="Wall stud lumber size"
        />
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={styles.sectionList}>
        {state.walls.map((w, idx) => (
          <div key={w.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>{w.label}</span>
              {state.walls.length > 1 && (
                <button
                  type="button"
                  class={styles.smallBtn}
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      walls: prev.walls.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Remove
                </button>
              )}
            </div>
            <DimensionRow
              id={`stw-${w.id}`}
              label="Wall Run Length"
              value={String(w.length)}
              unit={w.unit}
              units={lenUnits}
              onValueChange={(v) =>
                setState((prev) => ({
                  ...prev,
                  walls: prev.walls.map((item, i) =>
                    i === idx ? { ...item, length: parseNum(v, 0) } : item,
                  ),
                }))
              }
              onUnitChange={(u, v) =>
                setState((prev) => ({
                  ...prev,
                  walls: prev.walls.map((item, i) =>
                    i === idx ? { ...item, unit: u, length: parseNum(v, 0) } : item,
                  ),
                }))
              }
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        class={styles.addBtn}
        onClick={() =>
          setState((prev) => ({
            ...prev,
            walls: [
              ...prev.walls,
              {
                id: `w-${Date.now()}`,
                label: `Wall Run ${prev.walls.length + 1}`,
                length: prev.unitSystem === 'us' ? 12 : 3.6,
                unit: prev.unitSystem === 'us' ? 'ft' : 'm',
              },
            ],
          }))
        }
      >
        + Add Wall Segment
      </button>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 0.9rem;">
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-height">
            <span>Wall Height / Precut</span>
          </label>
          <select
            id="st-height"
            value={state.heightMode}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                heightMode: (e.target as HTMLSelectElement).value as StudUiState['heightMode'],
              }))
            }
            class={styles.fullSelect}
          >
            <option value="8ft">8 ft Ceiling (92-5/8" precut)</option>
            <option value="9ft">9 ft Ceiling (104-5/8" precut)</option>
            <option value="10ft">10 ft Ceiling (116-5/8" precut)</option>
            <option value="12ft">12 ft Wall (12 ft stock)</option>
            <option value="custom">Custom Wall Height</option>
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-spacing">
            <span>Stud Spacing (OC)</span>
          </label>
          <select
            id="st-spacing"
            value={state.spacingPreset}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                spacingPreset: (e.target as HTMLSelectElement)
                  .value as StudUiState['spacingPreset'],
              }))
            }
            class={styles.fullSelect}
          >
            <option value="16in">16 in OC (Standard)</option>
            <option value="24in">24 in OC</option>
            <option value="400mm">400 mm OC</option>
            <option value="600mm">600 mm OC</option>
          </select>
        </div>

        {state.heightMode === 'custom' && (
          <DimensionRow
            id="st-ch"
            label="Custom Wall Height"
            value={String(state.customHeight)}
            unit={state.customHeightUnit}
            units={lenUnits}
            onValueChange={(v) => setState((prev) => ({ ...prev, customHeight: parseNum(v, 8) }))}
            onUnitChange={(u, v) =>
              setState((prev) => ({ ...prev, customHeightUnit: u, customHeight: parseNum(v, 8) }))
            }
          />
        )}

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-corners">
            <span>L-Corners (+2 studs ea)</span>
          </label>
          <input
            id="st-corners"
            type="number"
            min="0"
            step="1"
            value={state.corners}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                corners: parseNum((e.target as HTMLInputElement).value, 0),
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-tj">
            <span>T-Intersections (+2 ea)</span>
          </label>
          <input
            id="st-tj"
            type="number"
            min="0"
            step="1"
            value={state.tJunctions}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                tJunctions: parseNum((e.target as HTMLInputElement).value, 0),
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-doors">
            <span>Doors (+4 king/jack ea)</span>
          </label>
          <input
            id="st-doors"
            type="number"
            min="0"
            step="1"
            value={state.doors}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                doors: parseNum((e.target as HTMLInputElement).value, 0),
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-wins">
            <span>Windows (+4 king/jack ea)</span>
          </label>
          <input
            id="st-wins"
            type="number"
            min="0"
            step="1"
            value={state.windows}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                windows: parseNum((e.target as HTMLInputElement).value, 0),
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>

        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Top Plate Rule</span>
          </span>
          <div class={styles.chipRow}>
            <button
              type="button"
              class={`${styles.chipBtn} ${state.doubleTopPlate ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, doubleTopPlate: true }))}
            >
              Double Top (3 plates)
            </button>
            <button
              type="button"
              class={`${styles.chipBtn} ${!state.doubleTopPlate ? styles.chipBtnActive : ''}`}
              onClick={() => setState((prev) => ({ ...prev, doubleTopPlate: false }))}
            >
              Single (2)
            </button>
          </div>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="st-pstock">
            <span>Plate Stock Board Length</span>
          </label>
          <select
            id="st-pstock"
            value={state.plateStockLengthFt}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                plateStockLengthFt: parseNum((e.target as HTMLSelectElement).value, 16),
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
          <span>Cull / Crooked Stud Waste %</span>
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
        id="st-price"
        label={`Local Lumber Price per ${state.lumberSize} Stud`}
        unitLabel="/ stud"
        quantity={result.totalStuds}
        quantityUnitLabel="studs"
        priceInput={state.pricePerStudInput}
        onPriceChange={(pricePerStudInput) =>
          setState((prev) => ({ ...prev, pricePerStudInput }))
        }
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title={`Wall Framing Elevation (${state.spacingPreset})`}
        scaleNote={
          result.precutStudIn
            ? `Precut ${formatInchesToEighths(result.precutStudIn)} + ${state.doubleTopPlate ? '4.5"' : '3"'} plates = ${formatInchesToEighths(result.framedHeightWithPlatesIn)}`
            : `${formatNum(result.totalWallLengthFt, 1)} LF total wall`
        }
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Wall framing elevation with double top plate and openings">
          <rect x="30" y="20" width="300" height="6" fill="var(--primary-soft)" stroke="var(--primary)" />
          {state.doubleTopPlate && (
            <rect x="30" y="26" width="300" height="6" fill="var(--primary-soft)" stroke="var(--primary)" />
          )}
          <rect x="30" y="96" width="300" height="6" fill="var(--amber-soft)" stroke="var(--amber)" />
          {[34, 68, 102, 136, 224, 258, 292, 322].map((x) => (
            <rect key={`s-${x}`} x={x} y={state.doubleTopPlate ? 32 : 26} width="5" height={state.doubleTopPlate ? 64 : 70} fill="var(--primary)" />
          ))}
          <rect x="148" y="34" width="64" height="10" fill="var(--amber)" />
          <rect x="144" y="44" width="5" height="52" fill="var(--amber)" />
          <rect x="211" y="44" width="5" height="52" fill="var(--amber)" />
          <text x="180" y="120" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            {result.fieldStuds} field + {result.cornerStuds + result.tStuds} corner/T + {result.openingStuds} king/jack
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Total ${state.lumberSize} Studs (incl. ${state.wastePct}% waste)`}
        primaryValue={`${result.totalStuds} studs`}
        subline={`Subtotal ${result.subtotalStuds} + ${result.wasteStuds} waste · ${result.plateBoards} × ${state.plateStockLengthFt}-ft plates`}
        metrics={[
          { label: 'Field Studs', value: `${result.fieldStuds} pcs` },
          { label: 'Corners + T + Openings', value: `${result.cornerStuds + result.tStuds + result.openingStuds} pcs` },
          { label: 'Top/Bottom Plates', value: `${formatNum(result.plateLinearFt, 0)} LF` },
          { label: 'Header Allowance', value: `${result.headerBoards} boards` },
        ]}
        stepProof={`Framed height: ${formatInchesToEighths(result.framedHeightWithPlatesIn)} · Gross wall area ${formatNum(result.grossWallAreaSqFt, 0)} ft²`}
        disclaimer="Check your local code for treated-lumber rules where plates sit on concrete. Header sizes and stud spacing depend on the loads and spans in your local building code."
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
      mobileSummaryLabel="Total Studs"
      mobileSummaryValue={`${result.totalStuds} studs · ${result.plateBoards} plates`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
