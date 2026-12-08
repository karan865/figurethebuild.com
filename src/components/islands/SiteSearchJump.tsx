import { useEffect, useRef, useState } from 'preact/hooks';
import { TOOL_CATALOG } from '@/data/catalog.ts';
import styles from './SiteSearchJump.module.css';

export function SiteSearchJump() {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? TOOL_CATALOG.filter((tool) => {
        const haystack = [
          tool.name,
          tool.shortScope,
          tool.outputChips.join(' '),
          tool.keywords.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalized);
      })
    : [];

  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if (e.key !== '/') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase() ?? '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  function handleKeyDown(e: KeyboardEvent) {
    if (matches.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = matches[activeIndex] ?? matches[0];
      if (target) {
        window.location.href = target.path;
      }
    } else if (e.key === 'Escape') {
      setQuery('');
      setFocused(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div class={styles.searchWrap}>
      <label class="sr-only" for="home-tool-jump">
        Jump to a calculator by material, unit, or task
      </label>
      <div class={styles.searchBox}>
        <svg width="18" height="18" class={styles.searchIcon} aria-hidden="true">
          <use href="/icons/sprite.svg#ui-search" />
        </svg>
        <input
          ref={inputRef}
          id="home-tool-jump"
          type="search"
          autocomplete="off"
          placeholder="Jump to tool, unit, or task (e.g. concrete, 4/12 pitch, tons, rebar)..."
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 160)}
          onInput={(e) => {
            setQuery((e.target as HTMLInputElement).value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          class={styles.searchInput}
        />
        <kbd class={styles.kbdHint} title="Press slash to focus">
          /
        </kbd>
      </div>

      {focused && normalized.length > 0 && (
        <div class={styles.dropdown} role="listbox" aria-label="Matching calculators">
          {matches.length > 0 ? (
            matches.map((tool, idx) => (
              <a
                key={tool.slug}
                href={tool.path}
                role="option"
                aria-selected={idx === activeIndex}
                class={`${styles.resultRow} ${idx === activeIndex ? styles.resultRowActive : ''}`}
              >
                <span class={styles.resultName}>{tool.name}</span>
                <span class={styles.resultMeta}>{tool.outputChips.join(' · ')}</span>
              </a>
            ))
          ) : (
            <div class={styles.emptyState}>
              No matching launch tool. <a href="/tools/">Browse full spec matrix →</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
