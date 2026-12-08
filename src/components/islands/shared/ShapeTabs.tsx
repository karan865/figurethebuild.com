import styles from './calc-ui.module.css';

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface ShapeTabsProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}

export function ShapeTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Calculation mode',
}: ShapeTabsProps<T>) {
  return (
    <div class={styles.tabs} role="tablist" aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            class={`${styles.tabBtn} ${active ? styles.tabBtnActive : ''}`}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
