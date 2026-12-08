export type SourceVerificationMode = 'conservative' | 'full-constant-audit';

export const BRAND_NAME = 'Figure The Build';
export const SITE_URL = 'https://figurethebuild.com';
export const OWNER_EMAIL = 'khushbookaranyadav123@gmail.com';

export const FOUNDER = {
  name: 'Karan Kumar',
  role: 'Founder & developer',
  qualification: 'Senior software engineer',
  instagram: '',
  photoPath: '/images/founder.webp',
} as const;

/**
 * Honesty Gate (05_CLAUDE_REVIEW.md #12 & 02 §3.1):
 * Keep 'conservative' until the human owner opens every URL and signs docs/REVIEW_LOG.md.
 */
export const SOURCE_VERIFICATION_MODE: SourceVerificationMode = 'conservative';

/**
 * Initial 19-URL launch date. Post-launch G5 cadence throttling applies strictly after this date.
 */
export const LAUNCH_DATE = '2026-12-08';

export const FILL_DIRT_SLUG = '/fill-dirt-calculator/';

/**
 * Day-1 zero-tracker defaults (04 §1 & §5).
 */
export const GA_ID = '';
export const ADS_ENABLED = false;

export function hasPendingPlaceholders(): boolean {
  return (
    SITE_URL.includes('.invalid') ||
    OWNER_EMAIL.includes('.invalid') ||
    SITE_URL.trim().length === 0 ||
    OWNER_EMAIL.trim().length === 0
  );
}

export function canonicalUrl(path: string): string {
  const base = SITE_URL.replace(/\/+$/, '');
  if (path === '/') {
    return `${base}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}
