export function encodeSpecState(state: unknown): string {
  try {
    const json = JSON.stringify(state);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

export function decodeSpecState<T>(search: string): Partial<T> | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('s');
    if (!raw) return null;
    const base64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed === 'object') {
      return parsed as Partial<T>;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildShareUrl(state: unknown): string {
  if (typeof window === 'undefined') return '';
  const encoded = encodeSpecState(state);
  if (!encoded) return window.location.href.split('?')[0];
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('s', encoded);
  return url.toString();
}
