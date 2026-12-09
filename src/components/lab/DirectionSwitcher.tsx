// TEMPORARY: delete once a direction is chosen and locked in DESIGN.md.
import { useEffect, useState } from 'react';

const directions = [
  { id: 'workbench', name: 'A · Precision Telemetry Workbench' },
  { id: 'notebook', name: 'B · Scientific Field Notebook' },
  { id: 'swiss', name: 'C · Swiss Clinical Data Index' },
];

const pairings = [
  { id: 'default', name: 'Direction default', display: '', body: '', weight: '' },
  { id: 'p1', name: 'Bricolage Grotesque / IBM Plex Sans', display: '"Bricolage Grotesque Variable"', body: '"IBM Plex Sans"', weight: '600' },
  { id: 'p2', name: 'Instrument Serif / Public Sans', display: '"Instrument Serif"', body: '"Public Sans Variable"', weight: '400' },
  { id: 'p3', name: 'Fraunces / IBM Plex Sans', display: '"Fraunces Variable"', body: '"IBM Plex Sans"', weight: '600' },
  { id: 'p4', name: 'Newsreader / Public Sans', display: '"Newsreader Variable"', body: '"Public Sans Variable"', weight: '500' },
  { id: 'p5', name: 'Source Serif 4 / IBM Plex Sans', display: '"Source Serif 4 Variable"', body: '"IBM Plex Sans"', weight: '600' },
  { id: 'p6', name: 'IBM Plex Mono / Public Sans', display: '"IBM Plex Mono"', body: '"Public Sans Variable"', weight: '500' },
  { id: 'p7', name: 'Bricolage Grotesque / Source Serif 4', display: '"Bricolage Grotesque Variable"', body: '"Source Serif 4 Variable"', weight: '700' },
];

export default function DirectionSwitcher() {
  const [direction, setDirection] = useState('workbench');
  const [pairing, setPairing] = useState('default');
  const [open, setOpen] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.direction = direction;
  }, [direction]);

  useEffect(() => {
    const p = pairings.find((x) => x.id === pairing)!;
    const s = document.documentElement.style;
    if (!p.display) {
      s.removeProperty('--font-display');
      s.removeProperty('--font-body');
      s.removeProperty('--display-weight');
    } else {
      s.setProperty('--font-display', `${p.display}, Georgia, serif`);
      s.setProperty('--font-body', `${p.body}, sans-serif`);
      s.setProperty('--display-weight', p.weight);
    }
  }, [pairing]);

  return (
    <aside
      aria-label="Direction and font lab"
      className="fixed right-4 bottom-4 z-50 w-72 rounded-card border border-hairline bg-surface text-ink shadow-[0_12px_32px_rgb(0_0_0/.35)]"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mono flex w-full items-center justify-between px-4 py-3 text-xs"
      >
        <span>Direction & font lab</span>
        <span aria-hidden>{open ? '–' : '+'}</span>
      </button>
      {open && (
        <div className="space-y-4 border-t border-hairline px-4 py-4">
          <fieldset className="space-y-2">
            <legend className="mono mb-1 text-xs text-ink-muted">Direction</legend>
            {directions.map((d) => (
              <label key={d.id} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="direction"
                  value={d.id}
                  checked={direction === d.id}
                  onChange={() => setDirection(d.id)}
                  className="accent-[var(--accent)]"
                />
                {d.name}
              </label>
            ))}
          </fieldset>
          <label className="block">
            <span className="mono mb-1 block text-xs text-ink-muted">Font pairing (display / body)</span>
            <select
              value={pairing}
              onChange={(e) => setPairing(e.target.value)}
              className="w-full rounded-button border border-hairline bg-canvas px-2 py-2 text-sm text-ink"
            >
              {pairings.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </aside>
  );
}
