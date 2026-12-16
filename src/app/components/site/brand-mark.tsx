import {brandIcons, type BrandIconName} from '@/app/lib/brand-icons';

export type MarkName = BrandIconName | 'clawd';

const CLAWD_COLOR = '#D97757';

/**
 * A tool or platform logo. Decorative by default: the name is always
 * written next to it, so the mark itself is hidden from screen readers.
 * `tone='brand'` uses the brand colour, `tone='current'` the text colour.
 */
export function BrandMark({
  name,
  tone = 'brand',
  className,
}: {
  name: MarkName;
  tone?: 'brand' | 'current';
  className?: string;
}) {
  if (name === 'clawd') {
    // Clawd, the Claude Code mascot, drawn on its terminal pixel grid.
    return (
      <svg
        viewBox='0 0 18 10'
        aria-hidden
        className={className}
        fill={tone === 'brand' ? CLAWD_COLOR : 'currentColor'}
        shapeRendering='crispEdges'
      >
        <rect x='3' y='0' width='12' height='2' />
        <rect x='3' y='2' width='2' height='2' />
        <rect x='6' y='2' width='6' height='2' />
        <rect x='13' y='2' width='2' height='2' />
        <rect x='1' y='4' width='16' height='2' />
        <rect x='3' y='6' width='12' height='2' />
        <rect x='4' y='8' width='1' height='2' />
        <rect x='6' y='8' width='1' height='2' />
        <rect x='11' y='8' width='1' height='2' />
        <rect x='13' y='8' width='1' height='2' />
      </svg>
    );
  }

  const icon = brandIcons[name];
  return (
    <svg
      viewBox='0 0 24 24'
      aria-hidden
      className={className}
      fill={tone === 'brand' ? icon.color : 'currentColor'}
    >
      <path d={icon.path} />
    </svg>
  );
}
