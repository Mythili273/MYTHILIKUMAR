const HEADER_BAR_SELECTOR = '[data-navbar-bar]';
const DEFAULT_HEADER_OFFSET = 76;
const EXTRA_SCROLL_PADDING = 16;

export const SECTION_NAV_EVENT = 'portfolio:navigate';

export function getHeaderOffset(): number {
  if (typeof document === 'undefined') return DEFAULT_HEADER_OFFSET;
  const bar = document.querySelector<HTMLElement>(HEADER_BAR_SELECTOR);
  if (!bar) return DEFAULT_HEADER_OFFSET;
  const rect = bar.getBoundingClientRect();
  return Math.ceil(rect.height || DEFAULT_HEADER_OFFSET);
}

export function getSectionTop(element: HTMLElement): number {
  return element.getBoundingClientRect().top + window.scrollY;
}

export function navigateToSection(
  targetId: string,
  options: {updateHash?: boolean; behavior?: ScrollBehavior} = {},
): boolean {
  const id = targetId.replace(/^#/, '');
  const {updateHash = true} = options;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior =
    options.behavior ?? (prefersReducedMotion ? 'auto' : 'smooth');

  if (id === 'home' || id === 'top') {
    window.dispatchEvent(
      new CustomEvent(SECTION_NAV_EVENT, {detail: {id: 'home'}}),
    );
    window.scrollTo({top: 0, behavior});
    if (updateHash) {
      window.history.replaceState(null, '', '#home');
    }
    return true;
  }

  const element = document.getElementById(id);
  if (!element) return false;

  const headerOffset = getHeaderOffset();
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const targetTop = Math.min(
    maxScroll,
    Math.max(0, getSectionTop(element) - headerOffset - EXTRA_SCROLL_PADDING),
  );

  window.dispatchEvent(new CustomEvent(SECTION_NAV_EVENT, {detail: {id}}));
  window.scrollTo({top: targetTop, behavior});

  if (updateHash) {
    window.history.replaceState(null, '', `#${id}`);
  }
  return true;
}
