const CELL = 10;

const colours: Record<string, string> = {
  k: '#0d1130', // outline
  O: '#ffb27a', o: '#ff8a47', d: '#d2501f', // nose and fins: lit, mid, shaded
  W: '#fffaf0', w: '#ece3cc', g: '#a9a7b8', // body: highlight, lit, shaded
  N: '#4a527f', n: '#2a3058', B: '#6a73a8', // band and nozzle
  Y: '#f6dfa0', y: '#fff6d6', // porthole, lit like the tower windows
  F: '#f2b765', f: '#f9dc98', c: '#fffbe8', // flame, outside in
};

// Hand-drawn pixel art: one character per 10-unit pixel, "." is empty.
const rocket = [
  '.........kk.........',
  '........kOdk........',
  '........kOdk........',
  '.......kOOddk.......',
  '.......kOOddk.......',
  '......kOOOdddk......',
  '......kOOOdddk......',
  '......kkkkkkkk......',
  '......kWwwwwgk......',
  '......kWwkkwgk......',
  '......kWkyYkgk......',
  '......kWkYYkgk......',
  '......kWwkkwgk......',
  '......kWwwwwgk......',
  '......kWwwwwgk......',
  '......kWwwwwgk......',
  '......kWwwwwgk......',
  '.....kkWwwwwgkk.....',
  '....kokWwwwwgkdk....',
  '...kookWwwwwgkddk...',
  '...kookWwwwwgkddk...',
  '..kOookNNNNNnkdddk..',
  '..kOookNNNNNnkdddk..',
  '..kOokkkkkkkkkkddk..',
  '..kokk.kBBnnk.kkdk..',
  '..kk...kBBnnk...kk..',
  '.......kkkkkk.......',
];

const flame = [
  '........FccF........',
  '.......FfccfF.......',
  '.......FfccfF.......',
  '.......FfccfF.......',
  '........FffF........',
  '........FffF........',
  '.........FF.........',
  '.........FF.........',
];

/** Draws a pixel map as rects, merging runs of one colour along each row. */
function pixels(rows: string[], top: number) {
  return rows.flatMap((row, y) => {
    const runs = [];
    for (let x = 0; x < row.length; ) {
      const key = row[x];
      let end = x + 1;
      while (row[end] === key) end += 1;
      if (key !== '.') {
        runs.push(
          <rect key={`${x}-${y}`} x={x * CELL} y={top + y * CELL} width={(end - x) * CELL} height={CELL} fill={colours[key]} />,
        );
      }
      x = end;
    }
    return runs;
  });
}

/** A pixel-art rocket in the wallpaper's palette; decoration that launches as the page scrolls. */
export function HeroRocket() {
  return (
    <div className="hero-rocket" aria-hidden="true">
      <svg viewBox="0 0 200 270">
        <g className="rocket-flame">
          <g className="rocket-flame-flicker">{pixels(flame, 260)}</g>
        </g>
        <g className="rocket-shapes">{pixels(rocket, 0)}</g>
      </svg>
    </div>
  );
}

/** The same rocket standing still with its engine off, for the footer's launch pad. */
export function ParkedRocket({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 270" aria-hidden="true">
      {pixels(rocket, 0)}
    </svg>
  );
}
