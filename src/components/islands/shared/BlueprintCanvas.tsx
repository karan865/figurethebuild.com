import type { ComponentChildren } from 'preact';
import styles from './calc-ui.module.css';

interface BlueprintCanvasProps {
  title: string;
  scaleNote: string;
  children: ComponentChildren;
}

export function BlueprintCanvas({ title, scaleNote, children }: BlueprintCanvasProps) {
  return (
    <div class={styles.blueprintBox} aria-label={title}>
      {children}
      <div class={styles.blueprintCaption}>
        <span>{title}</span>
        <span>{scaleNote}</span>
      </div>
    </div>
  );
}
