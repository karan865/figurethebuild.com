import type { ComponentChildren } from 'preact';
import styles from './calc-ui.module.css';

export interface MetricCardItem {
  label: string;
  value: string;
}

interface ResultHeroCardProps {
  eyebrow: string;
  primaryValue: string;
  subline?: string;
  metrics: readonly MetricCardItem[];
  disclaimer?: string;
  stepProof?: string;
  actions?: ComponentChildren;
}

export function ResultHeroCard({
  eyebrow,
  primaryValue,
  subline,
  metrics,
  disclaimer,
  stepProof,
  actions,
}: ResultHeroCardProps) {
  return (
    <div class={styles.heroResultCard} aria-live="polite">
      <div class={styles.heroEyebrow}>{eyebrow}</div>
      <div class={styles.heroMainValue}>{primaryValue}</div>
      {subline && <div class={styles.heroSubline}>{subline}</div>}

      {metrics.length > 0 && (
        <ul class={styles.metricsList}>
          {metrics.map((m) => (
            <li key={m.label} class={styles.metricItem}>
              <span class={styles.metricLabel}>{m.label}</span>
              <span class={styles.metricVal}>{m.value}</span>
            </li>
          ))}
        </ul>
      )}

      {stepProof && <div class={styles.liveStepProof}>{stepProof}</div>}
      {disclaimer && <div class={styles.disclaimerNote}>{disclaimer}</div>}
      {actions}
    </div>
  );
}
