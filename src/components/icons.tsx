/**
 * One icon family: 24-unit grid, square caps, mitred joins, stroke fixed in
 * screen px across sizes. Three sizes: ui (16), service (32), ind (12).
 */
type Shape = ['path', string] | ['circle', number, number, number] | ['rect', number, number, number, number];

const GLYPHS = {
  phone: [['path', 'M8.5 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3.5l-4.5-1.5-2 2.5a12 12 0 0 1-6-6l2.5-2z']],
  arrow: [['path', 'M4 12h16'], ['path', 'M14 6l6 6-6 6']],
  arrowL: [['path', 'M20 12H4'], ['path', 'M10 6l-6 6 6 6']],
  close: [['path', 'M5 5l14 14'], ['path', 'M19 5L5 19']],
  menu: [['path', 'M3 7h18'], ['path', 'M3 12h18'], ['path', 'M3 17h11']],
  mail: [['rect', 3, 5, 18, 14], ['path', 'M3 6l9 7 9-7']],
  check: [['path', 'M4 12.5l5 5L20 6.5']],
  pin: [['path', 'M12 21c-4-4.5-6.5-8-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 13 16 16.5 12 21z'], ['circle', 12, 9.5, 2.25]],
  clock: [['circle', 12, 12, 9], ['path', 'M12 7v5.5l3.5 2']],
  shield: [['path', 'M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6z'], ['path', 'M8.5 12l2.5 2.5 4.5-5']],
  radius: [['circle', 12, 12, 8], ['circle', 12, 12, 2], ['path', 'M12 1.5v4'], ['path', 'M12 18.5v4'], ['path', 'M1.5 12h4'], ['path', 'M18.5 12h4']],
  schedule: [['rect', 3.5, 5, 17, 15], ['path', 'M3.5 9.5h17'], ['path', 'M8 3v4'], ['path', 'M16 3v4'], ['path', 'M8 13.5h3'], ['path', 'M13 13.5h3'], ['path', 'M8 16.5h3']],
  quote: [['path', 'M6 2.5h9l4 4v15H6z'], ['path', 'M15 2.5v4h4'], ['path', 'M9 11h7'], ['path', 'M9 14.5h7'], ['path', 'M9 18h4']],
  trailer: [['path', 'M2 7h14v7H2z'], ['path', 'M2 10.5h14'], ['path', 'M16 12h5.5'], ['path', 'M21.5 11v2'], ['circle', 6, 17, 2], ['circle', 11, 17, 2]],
  truck: [['path', 'M2 6h11v9.5H2z'], ['path', 'M13 9h4.5l3.5 4v2.5h-8'], ['path', 'M15 9v4h6'], ['circle', 6, 18, 2], ['circle', 17, 18, 2]],
  debris: [['path', 'M3 10h18l-2 9H5z'], ['path', 'M7 10l2.5-4 2.5 2 2-3.5 3 5.5'], ['path', 'M8 13v3'], ['path', 'M12 13v3'], ['path', 'M16 13v3']],
  tree: [['path', 'M12 2.5l6 8.5h-3l4 6H5l4-6H6z'], ['path', 'M12 17v4.5'], ['path', 'M3 21.5h18']],
  storm: [['path', 'M3 8.5h10.5A2.5 2.5 0 1 0 11 6'], ['path', 'M3 12.5h15.5A2.5 2.5 0 1 1 16 15'], ['path', 'M3 16.5h7']],
  loader: [['path', 'M4 15.5h9a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4z'], ['path', 'M4 15.5V8h6l2 4v3.5'], ['path', 'M12 11.5l5-3.5'], ['path', 'M17 6l4 1.5-1 4.5-3-1z']],
  rolloff: [['path', 'M3 9h18l-1.5 8h-15z'], ['path', 'M3 9l1.5-3h15L21 9'], ['circle', 6.5, 19.5, 1.5], ['circle', 17.5, 19.5, 1.5]],
  timber: [['circle', 12, 9.5, 5.5], ['circle', 12, 9.5, 1.5], ['path', 'M2 17h20v3.5H2z'], ['path', 'M8 17v3.5'], ['path', 'M16 17v3.5']],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof GLYPHS;

const SIZES = { ui: { s: 16, w: 1.5 }, service: { s: 32, w: 1.5 }, ind: { s: 12, w: 1.25 } };

export function Icon({ name, size = 'ui', className }: { name: IconName; size?: keyof typeof SIZES; className?: string }) {
  const k = SIZES[size];
  return (
    <svg
      width={k.s}
      height={k.s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={k.w}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={'block shrink-0 overflow-visible ' + (className ?? '')}
    >
      {(GLYPHS[name] as Shape[]).map((p, i) => {
        if (p[0] === 'path') return <path key={i} d={p[1]} vectorEffect="non-scaling-stroke" />;
        if (p[0] === 'circle') return <circle key={i} cx={p[1]} cy={p[2]} r={p[3]} vectorEffect="non-scaling-stroke" />;
        return <rect key={i} x={p[1]} y={p[2]} width={p[3]} height={p[4]} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}
