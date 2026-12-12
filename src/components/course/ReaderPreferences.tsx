import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import './reader-edition.css';

const KEY = 'akuntansihub:reader:1';
const sizes = [16, 17, 18, 20, 22, 24] as const;
const defaults = { size: 2, serif: false, spaced: false };
function load() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return {
      size: Number.isInteger(value?.size) && sizes[value.size] ? value.size as number : defaults.size,
      serif: value?.serif === true,
      spaced: value?.spaced === true,
    };
  } catch { return defaults; }
}

export function useReaderPreferences() {
  const [prefs, setPrefs] = useState(load);
  function update(next: typeof prefs) {
    setPrefs(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Per-visit settings still work. */ }
  }
  const fontSize = sizes[prefs.size];
  const style = {
    '--reader-size': fontSize + 'px',
    '--reader-leading': prefs.spaced ? 2 : 1.73,
    '--reader-font': prefs.serif ? 'Georgia, Cambria, serif' : 'var(--study-font, system-ui, sans-serif)',
  } as CSSProperties;
  return { prefs, update, fontSize, style };
}

export default function ReaderPreferences({ prefs, update, fontSize }: ReturnType<typeof useReaderPreferences>) {
  const root = useRef<HTMLDetailsElement>(null);
  function close() {
    if (!root.current) return;
    root.current.open = false;
    root.current.querySelector('summary')?.focus({ preventScroll: true });
  }
  useEffect(() => {
    const dismiss = (event: Event) => {
      if (root.current?.open && event.target instanceof Node && !root.current.contains(event.target)) root.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !root.current?.open) return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape, true);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape, true);
    };
  }, []);
  return <details className="reader-type" ref={root}>
    <summary aria-label="Atur tampilan bacaan" title="Atur tampilan bacaan">Aa</summary>
    <div className="reader-type-panel" role="group" aria-label="Tampilan bacaan">
      <div><strong>Tampilan bacaan</strong>
        <button type="button" onClick={close} aria-label="Tutup pengaturan bacaan"><X size={17}/></button>
      </div>
      <div><span>Ukuran teks</span>
        <button type="button" disabled={prefs.size === 0} onClick={() => update({ ...prefs, size: prefs.size - 1 })} aria-label="Perkecil teks"><Minus size={15}/></button>
        <output aria-live="polite">{fontSize} px</output>
        <button type="button" disabled={prefs.size === sizes.length - 1} onClick={() => update({ ...prefs, size: prefs.size + 1 })} aria-label="Perbesar teks"><Plus size={15}/></button>
      </div>
      <button type="button" aria-pressed={prefs.serif} onClick={() => update({ ...prefs, serif: !prefs.serif })}>
        <span style={{ fontFamily: 'Georgia, serif' }}>Huruf serif</span>{prefs.serif && <Check size={16}/>}
      </button>
      <button type="button" aria-pressed={prefs.spaced} onClick={() => update({ ...prefs, spaced: !prefs.spaced })}>
        Jarak baris longgar{prefs.spaced && <Check size={16}/>}
      </button>
      <button type="button" onClick={() => update(defaults)}>Kembalikan pengaturan awal</button>
    </div>
  </details>;
}
