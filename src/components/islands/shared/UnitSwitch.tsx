import type { UnitSystem } from '@/lib/units.ts';
import styles from './calc-ui.module.css';

interface UnitSwitchProps {
  value: UnitSystem;
  onChange: (next: UnitSystem) => void;
  usLabel?: string;
  metricLabel?: string;
}

export function UnitSwitch({
  value,
  onChange,
  usLabel = 'US (ft / in)',
  metricLabel = 'Metric (m / mm)',
}: UnitSwitchProps) {
  return (
    <div class={styles.unitSwitch} role="group" aria-label="Unit system">
      <button
        type="button"
        aria-pressed={value === 'us'}
        class={`${styles.unitBtn} ${value === 'us' ? styles.unitBtnActive : ''}`}
        onClick={() => value !== 'us' && onChange('us')}
      >
        {usLabel}
      </button>
      <button
        type="button"
        aria-pressed={value === 'metric'}
        class={`${styles.unitBtn} ${value === 'metric' ? styles.unitBtnActive : ''}`}
        onClick={() => value !== 'metric' && onChange('metric')}
      >
        {metricLabel}
      </button>
    </div>
  );
}
