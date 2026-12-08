import { formatNum, parseNum } from '@/lib/units.ts';
import styles from './calc-ui.module.css';

interface CostOptionalBoxProps {
  id: string;
  label: string;
  unitLabel: string;
  quantity: number;
  quantityUnitLabel: string;
  priceInput: string;
  onPriceChange: (next: string) => void;
}

export function CostOptionalBox({
  id,
  label,
  unitLabel,
  quantity,
  quantityUnitLabel,
  priceInput,
  onPriceChange,
}: CostOptionalBoxProps) {
  const unitPrice = parseNum(priceInput, 0);
  const hasPrice = priceInput.trim().length > 0 && unitPrice > 0;
  const totalCost = hasPrice ? quantity * unitPrice : 0;

  return (
    <details class={styles.costBox}>
      <summary class={styles.costSummary}>
        Optional: Estimate Material Cost (Enter Your Local Quote)
      </summary>
      <div class={styles.costBody}>
        <div class={styles.fieldRow}>
          <label class={styles.fieldLabel} for={id}>
            <span>{label}</span>
            <span class={styles.fieldHint}>Leave blank if unknown</span>
          </label>
          <div class={styles.inputGroup}>
            <span class={styles.unitTag}>$</span>
            <input
              id={id}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="Enter local quote"
              value={priceInput}
              onInput={(e) => onPriceChange((e.target as HTMLInputElement).value)}
              class={styles.numInput}
            />
            <span class={styles.unitTag}>{unitLabel}</span>
          </div>
        </div>

        <div class={styles.costResultLine} aria-live="polite">
          {hasPrice ? (
            <span>
              Estimated material subtotal:{' '}
              <strong class="mono">${formatNum(totalCost, 2)}</strong> ({formatNum(quantity, 2)}{' '}
              {quantityUnitLabel} × ${formatNum(unitPrice, 2)})
            </span>
          ) : (
            <span>Enter a local supplier quote above to calculate estimated material cost.</span>
          )}
        </div>
      </div>
    </details>
  );
}
