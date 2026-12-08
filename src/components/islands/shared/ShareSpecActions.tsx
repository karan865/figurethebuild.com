import { useState } from 'preact/hooks';
import { buildShareUrl } from '@/lib/url-state.ts';
import styles from './calc-ui.module.css';

interface ShareSpecActionsProps {
  summaryText: string;
  stateToShare: unknown;
  onReset: () => void;
}

export function ShareSpecActions({
  summaryText,
  stateToShare,
  onReset,
}: ShareSpecActionsProps) {
  const [status, setStatus] = useState('');

  function flash(msg: string) {
    setStatus(msg);
    setTimeout(() => setStatus(''), 2200);
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      flash('Spec copied');
    } catch {
      flash('Copy unsupported');
    }
  }

  async function handleShareLink() {
    try {
      const url = buildShareUrl(stateToShare);
      if (typeof window !== 'undefined' && url) {
        window.history.replaceState(null, '', url);
        await navigator.clipboard.writeText(url);
        flash('Share link copied');
      }
    } catch {
      flash('Link updated in URL');
    }
  }

  function handlePrint() {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  return (
    <div class={`${styles.actionsBar} no-print`}>
      <button type="button" class={styles.actionBtn} onClick={handleCopySummary}>
        <svg width="14" height="14" aria-hidden="true">
          <use href="/icons/sprite.svg#ui-copy" />
        </svg>
        Copy Job Sheet
      </button>
      <button type="button" class={styles.actionBtn} onClick={handlePrint}>
        <svg width="14" height="14" aria-hidden="true">
          <use href="/icons/sprite.svg#ui-print" />
        </svg>
        Print / PDF
      </button>
      <button type="button" class={styles.actionBtn} onClick={handleShareLink}>
        <svg width="14" height="14" aria-hidden="true">
          <use href="/icons/sprite.svg#ui-share" />
        </svg>
        Share Spec
      </button>
      <button type="button" class={styles.actionBtn} onClick={onReset}>
        <svg width="14" height="14" aria-hidden="true">
          <use href="/icons/sprite.svg#ui-reset" />
        </svg>
        Reset
      </button>
      {status && <span class={styles.statusToast}>{status}</span>}
    </div>
  );
}
