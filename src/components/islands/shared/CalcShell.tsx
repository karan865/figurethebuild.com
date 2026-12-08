import type { ComponentChildren } from 'preact';
import styles from './calc-ui.module.css';

interface CalcShellProps {
  mobileSummaryLabel: string;
  mobileSummaryValue: string;
  left: ComponentChildren;
  right: ComponentChildren;
}

export function CalcShell({
  mobileSummaryLabel,
  mobileSummaryValue,
  left,
  right,
}: CalcShellProps) {
  return (
    <div>
      <div class={styles.mobileStickyBar} aria-live="polite">
        <span class={styles.mobileStickyLabel}>{mobileSummaryLabel}</span>
        <span class={styles.mobileStickyValue}>{mobileSummaryValue}</span>
      </div>

      <div class={styles.workspace}>
        <div class={styles.panel}>{left}</div>
        <div class={styles.rightPane}>{right}</div>
      </div>
    </div>
  );
}
