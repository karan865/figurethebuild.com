import { useEffect, useState } from 'preact/hooks';
import {
  BRICK_SIZES,
  calculateBrick,
  type BrickOpeningInput,
  type BrickSizeId,
  type BrickWallInput,
} from '@/lib/engines/brick-engine.ts';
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
import { ShareSpecActions } from './shared/ShareSpecActions.tsx';
import { UnitSwitch } from './shared/UnitSwitch.tsx';
import styles from './shared/calc-ui.module.css';

interface BrickUiState {
  unitSystem: UnitSystem;
  sizeId: BrickSizeId;
  brickLengthIn: number;
  brickHeightIn: number;
  jointChoice: '3/8' | '1/2' | '10mm' | 'custom';
  jointIn: number;
  wythe: 1 | 2;
  wastePct: number;
  walls: BrickWallInput[];
  openings: BrickOpeningInput[];
  palletInput: string;
  priceInput: string;
}

function getInitialState(): BrickUiState {
  return {
    unitSystem: 'us',
    sizeId: 'modular',
    brickLengthIn: BRICK_SIZES.modular.lengthIn,
    brickHeightIn: BRICK_SIZES.modular.heightIn,
    jointChoice: '3/8',
    jointIn: 0.375,
    wythe: 1,
    wastePct: 5,
    walls: [{ id: 'w1', label: 'Main Wall', length: 20, height: 8, unit: 'ft' }],
    openings: [{ id: 'o1', label: 'Window', count: 1, width: 3, height: 4, unit: 'ft' }],
    palletInput: '',
    priceInput: '',
  };
}

export function BrickCalculator() {
  const [state, setState] = useState<BrickUiState>(getInitialState);

  useEffect(() => {
    const shared = decodeSpecState<BrickUiState>(window.location.search);
    if (shared && Array.isArray(shared.walls) && shared.walls.length > 0) {
      setState((prev) => ({ ...prev, ...shared }));
    }
  }, []);

  const palletVal = state.palletInput.trim() ? parseNum(state.palletInput, 0) : 0;

  const result = calculateBrick({
    walls: state.walls,
    openings: state.openings,
    brickLengthIn: state.brickLengthIn,
    brickHeightIn: state.brickHeightIn,
    mortarJointIn: state.jointIn,
    wythe: state.wythe,
    wastePct: state.wastePct,
    bricksPer80LbMortarBag: 37,
    bricksPer60LbMortarBag: 27.75, // Scaled from QUIKRETE's 80 lb figure: 37 × 60 ÷ 80
    palletSize: palletVal > 0 ? palletVal : null,
  });

  function handleUnitToggle(nextSys: UnitSystem) {
    if (nextSys === state.unitSystem) return;
    const lenTarget: LengthUnit = nextSys === 'us' ? 'ft' : 'm';
    setState((prev) => ({
      ...prev,
      unitSystem: nextSys,
      walls: prev.walls.map((w) => ({
        ...w,
        length: convertLength(w.length, w.unit, lenTarget, 3),
        height: convertLength(w.height, w.unit, lenTarget, 3),
        unit: lenTarget,
      })),
      openings: prev.openings.map((o) => ({
        ...o,
        width: convertLength(o.width, o.unit, lenTarget, 3),
        height: convertLength(o.height, o.unit, lenTarget, 3),
        unit: lenTarget,
      })),
    }));
  }

  function handleSizeChange(sizeId: BrickSizeId) {
    const spec = BRICK_SIZES[sizeId];
    setState((prev) => ({
      ...prev,
      sizeId,
      brickLengthIn: spec.lengthIn,
      brickHeightIn: spec.heightIn,
      jointChoice: spec.isMetricDefault ? '10mm' : '3/8',
      jointIn: spec.isMetricDefault ? 10 / 25.4 : 0.375,
    }));
  }

  const lenUnits: readonly LengthUnit[] = ['ft', 'in', 'yd', 'm', 'cm', 'mm'];

  const summaryText = [
    `Brick & Mortar Takeoff (${BRICK_SIZES[state.sizeId].label}, ${state.wythe === 2 ? 'Double' : 'Single'} Wythe)`,
    `Net Area: ${formatNum(result.netAreaSqFt, 1)} ft² (${formatNum(result.netAreaSqM, 2)} m²)`,
    `Bricks Needed (+${state.wastePct}%): ${result.totalBricks} bricks (${formatNum(result.bricksPerSqFt, 2)}/ft² · ${formatNum(result.bricksPerSqM, 2)}/m²)`,
    `QUIKRETE #1102 Mortar: ${result.mortar80LbBags} × 80 lb bags (or ${result.mortar60LbBags} × 60 lb)`,
    result.pallets !== null ? `Pallets: ${result.pallets}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const leftPanel = (
    <div>
      <div class={styles.controlsTopRow}>
        <div class={styles.chipRow}>
          <button
            type="button"
            class={`${styles.tabBtn} ${state.wythe === 1 ? styles.tabBtnActive : ''}`}
            onClick={() => setState((prev) => ({ ...prev, wythe: 1 }))}
          >
            Single Wythe
          </button>
          <button
            type="button"
            class={`${styles.tabBtn} ${state.wythe === 2 ? styles.tabBtnActive : ''}`}
            onClick={() => setState((prev) => ({ ...prev, wythe: 2 }))}
          >
            Double Wythe (2×)
          </button>
        </div>
        <UnitSwitch value={state.unitSystem} onChange={handleUnitToggle} />
      </div>

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-bottom: 0.9rem;">
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="brick-size">
            <span>Brick Standard (9 BIA + UK Metric)</span>
          </label>
          <select
            id="brick-size"
            value={state.sizeId}
            onChange={(e) => handleSizeChange((e.target as HTMLSelectElement).value as BrickSizeId)}
            class={styles.fullSelect}
          >
            {Object.values(BRICK_SIZES).map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for="mortar-joint">
            <span>Mortar Joint Thickness</span>
          </label>
          <select
            id="mortar-joint"
            value={state.jointChoice}
            onChange={(e) => {
              const c = (e.target as HTMLSelectElement).value as BrickUiState['jointChoice'];
              const val = c === '3/8' ? 0.375 : c === '1/2' ? 0.5 : c === '10mm' ? 10 / 25.4 : state.jointIn;
              setState((prev) => ({ ...prev, jointChoice: c, jointIn: val }));
            }}
            class={styles.fullSelect}
          >
            <option value="3/8">3/8 in (9.5 mm) Standard</option>
            <option value="1/2">1/2 in (12.7 mm) Thick Joint</option>
            <option value="10mm">10 mm (UK Metric Standard)</option>
            <option value="custom">Custom Joint (in)</option>
          </select>
        </div>

        {state.sizeId === 'custom' && (
          <>
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="brick-clen">
                <span>Brick Length (in)</span>
              </label>
              <input
                id="brick-clen"
                type="number"
                min="1"
                step="0.125"
                value={roundClean(state.brickLengthIn, 3)}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    brickLengthIn: parseNum((e.target as HTMLInputElement).value, 7.625),
                  }))
                }
                class={styles.numInput}
                style="border: 1px solid var(--border-strong); border-radius: 6px;"
              />
            </div>
            <div class={styles.fieldRow}>
              <label class={styles.fieldLabel} for="brick-cht">
                <span>Brick Height (in)</span>
              </label>
              <input
                id="brick-cht"
                type="number"
                min="1"
                step="0.125"
                value={roundClean(state.brickHeightIn, 3)}
                onInput={(e) =>
                  setState((prev) => ({
                    ...prev,
                    brickHeightIn: parseNum((e.target as HTMLInputElement).value, 2.25),
                  }))
                }
                class={styles.numInput}
                style="border: 1px solid var(--border-strong); border-radius: 6px;"
              />
            </div>
          </>
        )}

        {state.jointChoice === 'custom' && (
          <div class={styles.fieldRow}>
            <label class={styles.fieldLabel} for="brick-cjoint">
              <span>Custom Mortar Joint (in)</span>
            </label>
            <input
              id="brick-cjoint"
              type="number"
              min="0"
              step="0.0625"
              value={roundClean(state.jointIn, 4)}
              onInput={(e) =>
                setState((prev) => ({
                  ...prev,
                  jointIn: parseNum((e.target as HTMLInputElement).value, 0.375),
                }))
              }
              class={styles.numInput}
              style="border: 1px solid var(--border-strong); border-radius: 6px;"
            />
          </div>
        )}
      </div>

      <div class={styles.sectionList}>
        {state.walls.map((wall, idx) => (
          <div key={wall.id} class={styles.sectionCard}>
            <div class={styles.sectionCardHeader}>
              <span>{wall.label}</span>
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
            <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
              <DimensionRow
                id={`bwlen-${wall.id}`}
                label="Wall Length"
                value={String(wall.length)}
                unit={wall.unit}
                units={lenUnits}
                onValueChange={(v) =>
                  setState((prev) => ({
                    ...prev,
                    walls: prev.walls.map((w, i) =>
                      i === idx ? { ...w, length: parseNum(v, 0) } : w,
                    ),
                  }))
                }
                onUnitChange={(u, v) =>
                  setState((prev) => ({
                    ...prev,
                    walls: prev.walls.map((w, i) =>
                      i === idx ? { ...w, unit: u, length: parseNum(v, 0) } : w,
                    ),
                  }))
                }
              />
              <DimensionRow
                id={`bwht-${wall.id}`}
                label="Wall Height"
                value={String(wall.height)}
                unit={wall.unit}
                units={lenUnits}
                onValueChange={(v) =>
                  setState((prev) => ({
                    ...prev,
                    walls: prev.walls.map((w, i) =>
                      i === idx ? { ...w, height: parseNum(v, 0) } : w,
                    ),
                  }))
                }
                onUnitChange={(u, v) =>
                  setState((prev) => ({
                    ...prev,
                    walls: prev.walls.map((w, i) =>
                      i === idx ? { ...w, unit: u, height: parseNum(v, 0) } : w,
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
            walls: [
              ...prev.walls,
              {
                id: `w-${Date.now()}`,
                label: `Wall ${prev.walls.length + 1}`,
                length: prev.unitSystem === 'us' ? 16 : 5,
                height: prev.unitSystem === 'us' ? 8 : 2.4,
                unit: prev.unitSystem === 'us' ? 'ft' : 'm',
              },
            ],
          }))
        }
      >
        + Add Another Wall Run
      </button>

      <div style="margin-top: 0.9rem;">
        <div class={styles.sectionCardHeader}>
          <span>Door &amp; Window Openings (Subtracted)</span>
          <button
            type="button"
            class={styles.smallBtn}
            onClick={() =>
              setState((prev) => ({
                ...prev,
                openings: [
                  ...prev.openings,
                  {
                    id: `o-${Date.now()}`,
                    label: `Opening ${prev.openings.length + 1}`,
                    count: 1,
                    width: prev.unitSystem === 'us' ? 3 : 0.9,
                    height: prev.unitSystem === 'us' ? 6.67 : 2.03,
                    unit: prev.unitSystem === 'us' ? 'ft' : 'm',
                  },
                ],
              }))
            }
          >
            + Add Opening
          </button>
        </div>

        {state.openings.map((op, idx) => (
          <div key={op.id} class={styles.sectionCard} style="margin-bottom: 0.5rem;">
            <div class={styles.sectionCardHeader}>
              <span>{op.label}</span>
              <button
                type="button"
                class={styles.smallBtn}
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    openings: prev.openings.filter((_, i) => i !== idx),
                  }))
                }
              >
                Remove
              </button>
            </div>
            <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
              <DimensionRow
                id={`ow-${op.id}`}
                label="Width"
                value={String(op.width)}
                unit={op.unit}
                units={lenUnits}
                onValueChange={(v) =>
                  setState((prev) => ({
                    ...prev,
                    openings: prev.openings.map((o, i) =>
                      i === idx ? { ...o, width: parseNum(v, 0) } : o,
                    ),
                  }))
                }
                onUnitChange={(u, v) =>
                  setState((prev) => ({
                    ...prev,
                    openings: prev.openings.map((o, i) =>
                      i === idx ? { ...o, unit: u, width: parseNum(v, 0) } : o,
                    ),
                  }))
                }
              />
              <DimensionRow
                id={`oh-${op.id}`}
                label="Height"
                value={String(op.height)}
                unit={op.unit}
                units={lenUnits}
                onValueChange={(v) =>
                  setState((prev) => ({
                    ...prev,
                    openings: prev.openings.map((o, i) =>
                      i === idx ? { ...o, height: parseNum(v, 0) } : o,
                    ),
                  }))
                }
                onUnitChange={(u, v) =>
                  setState((prev) => ({
                    ...prev,
                    openings: prev.openings.map((o, i) =>
                      i === idx ? { ...o, unit: u, height: parseNum(v, 0) } : o,
                    ),
                  }))
                }
              />
              <div class={styles.fieldRow}>
                <label class={styles.fieldLabel} for={`oc-${op.id}`}>
                  <span>Count</span>
                </label>
                <input
                  id={`oc-${op.id}`}
                  type="number"
                  min="0"
                  step="1"
                  value={op.count}
                  onInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      openings: prev.openings.map((o, i) =>
                        i === idx
                          ? { ...o, count: parseNum((e.target as HTMLInputElement).value, 0) }
                          : o,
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

      <div class={`${styles.fieldGrid} ${styles.fieldGridTwo}`} style="margin-top: 0.9rem;">
        <div class={styles.fieldRow}>
          <span class={styles.fieldLabel}>
            <span>Breakage &amp; Cut Waste %</span>
          </span>
          <div class={styles.chipRow}>
            {[5, 10, 15].map((pct) => (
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
          <label class={styles.fieldLabel} for="brick-pallet">
            <span>Bricks per Pallet (optional)</span>
            <span class={styles.fieldHint}>Check supplier yard</span>
          </label>
          <input
            id="brick-pallet"
            type="number"
            min="1"
            step="1"
            placeholder="Enter plant count"
            value={state.palletInput}
            onInput={(e) =>
              setState((prev) => ({
                ...prev,
                palletInput: (e.target as HTMLInputElement).value,
              }))
            }
            class={styles.numInput}
            style="border: 1px solid var(--border-strong); border-radius: 6px;"
          />
        </div>
      </div>

      <CostOptionalBox
        id="brick-price"
        label="Supplier Price per Brick"
        unitLabel="/ brick"
        quantity={result.totalBricks}
        quantityUnitLabel="bricks"
        priceInput={state.priceInput}
        onPriceChange={(priceInput) => setState((prev) => ({ ...prev, priceInput }))}
      />
    </div>
  );

  const rightPanel = (
    <div>
      <BlueprintCanvas
        title="Running-Bond Wall Elevation"
        scaleNote={`Net ${formatNum(result.netAreaSqFt, 1)} ft² (${formatNum(result.netAreaSqM, 1)} m²) · ${state.openings.length} cutout(s)`}
      >
        <svg viewBox="0 0 360 132" width="100%" height="128" role="img" aria-label="Brick wall with opening deduction diagram">
          <rect x="36" y="20" width="288" height="86" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
          <line x1="36" y1="42" x2="324" y2="42" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="36" y1="64" x2="324" y2="64" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="36" y1="86" x2="324" y2="86" stroke="var(--border-strong)" stroke-width="1.2" />
          {state.openings.length > 0 && (
            <rect x="135" y="34" width="70" height="44" fill="var(--bg-grid)" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 2" />
          )}
          <text x="180" y="122" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">
            {formatNum(result.bricksPerSqFt, 2)}/ft² · {formatNum(result.bricksPerSqM, 2)}/m² ({state.wythe === 2 ? 'Double Wythe' : 'Single Wythe'})
          </text>
        </svg>
      </BlueprintCanvas>

      <ResultHeroCard
        eyebrow={`Total Bricks (incl. ${state.wastePct}% waste)`}
        primaryValue={`${formatNum(result.totalBricks, 0)} bricks`}
        subline={`Base ${formatNum(result.baseBricks, 0)} bricks · Net wall ${formatNum(result.netAreaSqFt, 1)} ft² (${formatNum(result.netAreaSqM, 2)} m²)`}
        metrics={[
          { label: '80 lb Mortar Bags', value: `${result.mortar80LbBags} bags` },
          { label: '60 lb Mortar Bags', value: `${result.mortar60LbBags} bags` },
          {
            label: state.unitSystem === 'metric' ? 'Bricks / m²' : 'Bricks / ft²',
            value:
              state.unitSystem === 'metric'
                ? `${formatNum(result.bricksPerSqM, 2)} / m²`
                : `${formatNum(result.bricksPerSqFt, 3)} / ft²`,
          },
          {
            label: 'Estimated Pallets',
            value: result.pallets !== null ? `${result.pallets} pallets` : 'Enter pallet count',
          },
        ]}
        disclaimer="Mortar bags use QUIKRETE No. 1102 (up to 37 bricks per 80 lb bag; 60 lb bags scaled to 27.75) and exclude mortar waste. Order brick ties separately for double-wythe walls."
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
      mobileSummaryLabel="Bricks Required"
      mobileSummaryValue={`${formatNum(result.totalBricks, 0)} bricks · ${result.mortar80LbBags} mortar`}
      left={leftPanel}
      right={rightPanel}
    />
  );
}
