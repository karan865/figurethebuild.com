import { convertLength, parseNum, type LengthUnit } from '@/lib/units.ts';
import styles from './calc-ui.module.css';

interface DimensionRowProps {
  id: string;
  label: string;
  hint?: string;
  value: string;
  unit: LengthUnit;
  units: readonly LengthUnit[];
  onValueChange: (nextValue: string) => void;
  onUnitChange: (nextUnit: LengthUnit, convertedValue: string) => void;
  step?: string;
  min?: string;
}

export function DimensionRow({
  id,
  label,
  hint,
  value,
  unit,
  units,
  onValueChange,
  onUnitChange,
  step = 'any',
  min = '0',
}: DimensionRowProps) {
  function handleSelectChange(nextUnit: LengthUnit) {
    if (nextUnit === unit) return;
    const trimmed = value.trim();
    if (!trimmed) {
      onUnitChange(nextUnit, '');
      return;
    }
    const parsed = parseNum(trimmed, NaN);
    if (!Number.isFinite(parsed)) {
      onUnitChange(nextUnit, value);
      return;
    }
    const converted = convertLength(parsed, unit, nextUnit, nextUnit === 'mm' ? 1 : 3);
    onUnitChange(nextUnit, String(converted));
  }

  return (
    <div class={styles.fieldRow}>
      <label class={styles.fieldLabel} for={id}>
        <span>{label}</span>
        {hint && <span class={styles.fieldHint}>{hint}</span>}
      </label>
      <div class={styles.inputGroup}>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onInput={(e) => onValueChange((e.target as HTMLInputElement).value)}
          class={styles.numInput}
        />
        {units.length > 1 ? (
          <select
            id={`${id}-unit`}
            name={`${id}-unit`}
            aria-label={`${label} unit`}
            value={unit}
            onChange={(e) => handleSelectChange((e.target as HTMLSelectElement).value as LengthUnit)}
            class={styles.unitSelect}
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        ) : (
          <span class={styles.unitTag}>{unit}</span>
        )}
      </div>
    </div>
  );
}
