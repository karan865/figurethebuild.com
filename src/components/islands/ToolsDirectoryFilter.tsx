import { useState } from 'preact/hooks';
import { TOOL_CATALOG, type JobPhaseId, type OutputFilterKey } from '@/data/catalog.ts';
import styles from './ToolsDirectoryFilter.module.css';

type FilterOption = 'all' | OutputFilterKey;
type ViewMode = 'table' | 'grid';

const FILTER_LABELS: readonly { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All (12)' },
  { key: 'volume', label: 'Volume (yd³ / m³)' },
  { key: 'weight', label: 'Weight (Tons / kg)' },
  { key: 'count', label: 'Pieces / Bags / Bundles' },
  { key: 'linear', label: 'Linear / Framing' },
];

const PHASE_HUES: Record<JobPhaseId, string> = {
  earthwork: '#059669',
  'concrete-paving': '#6d28d9',
  'masonry-steel': '#d97706',
  'framing-roof': '#2563eb',
};

export function ToolsDirectoryFilter() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [view, setView] = useState<ViewMode>('table');

  const visibleTools =
    filter === 'all'
      ? TOOL_CATALOG
      : TOOL_CATALOG.filter((tool) => tool.outputFilters.includes(filter));

  return (
    <div>
      <div class={styles.controlsBar}>
        <div class={styles.filterPills} role="group" aria-label="Filter calculators by output unit">
          {FILTER_LABELS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={filter === item.key}
              class={`${styles.filterBtn} ${filter === item.key ? styles.filterBtnActive : ''}`}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div class={styles.viewToggle} role="group" aria-label="Display layout">
          <button
            type="button"
            aria-pressed={view === 'table'}
            class={`${styles.viewBtn} ${view === 'table' ? styles.viewBtnActive : ''}`}
            onClick={() => setView('table')}
          >
            Spec Matrix
          </button>
          <button
            type="button"
            aria-pressed={view === 'grid'}
            class={`${styles.viewBtn} ${view === 'grid' ? styles.viewBtnActive : ''}`}
            onClick={() => setView('grid')}
          >
            Cards
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <div class="table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th scope="col">Calculator</th>
                <th scope="col">Job Modes &amp; Shapes</th>
                <th scope="col">Primary Outputs</th>
                <th scope="col">Unit Systems</th>
                <th scope="col">Referenced Specs</th>
              </tr>
            </thead>
            <tbody>
              {visibleTools.map((tool) => (
                <tr key={tool.slug}>
                  <td>
                    <a href={tool.path} class={styles.rowLink}>
                      <span
                        class="icon-tile"
                        style={`--hue: ${PHASE_HUES[tool.phase]}; width: 32px; height: 32px; border-radius: 9px;`}
                        aria-hidden="true"
                      >
                        <svg width="16" height="16">
                          <use href={`/icons/sprite.svg#${tool.iconId}`} />
                        </svg>
                      </span>
                      <span>{tool.name}</span>
                    </a>
                  </td>
                  <td>{tool.modesSummary}</td>
                  <td class="mono">{tool.outputChips.join(' · ')}</td>
                  <td>{tool.unitSystems}</td>
                  <td>{tool.standardLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div class={styles.cardsGrid}>
          {visibleTools.map((tool) => (
            <a
              key={tool.slug}
              href={tool.path}
              class={`${styles.cardItem} card card-interactive`}
              style={`--hue: ${PHASE_HUES[tool.phase]}`}
            >
              <div class={styles.cardHeader}>
                <span class="icon-tile" aria-hidden="true">
                  <svg width="22" height="22">
                    <use href={`/icons/sprite.svg#${tool.iconId}`} />
                  </svg>
                </span>
                <div class={styles.cardHeadText}>
                  <span class={styles.cardTitle}>
                    {tool.name} <span class={styles.cardArrow}>→</span>
                  </span>
                </div>
              </div>
              <p class={styles.cardModes}>{tool.modesSummary}</p>
              <div class={styles.cardChips}>
                {tool.outputChips.map((chip) => (
                  <span key={chip} class={styles.chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
