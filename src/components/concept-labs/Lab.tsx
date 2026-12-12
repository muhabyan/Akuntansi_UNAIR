import { useState, useId } from 'react'
import { Pin, RotateCcw } from 'lucide-react'
import type { Decision, Input, Model } from './lessons'
import './lab.css'

import { fmt } from './format'

function Slider({ input, value, update }: { input: Input; value: number; update: (v: number) => void }) {
  const [name, unit, min, max, step] = input
  const id = useId()
  return <div className="cl-knob">
    <label htmlFor={id}>{name}<strong aria-hidden="true">{fmt(value)} {unit}</strong></label>
    <input id={id} type="range" min={min} max={max} step={step} value={value}
      aria-valuetext={fmt(value) + ' ' + unit} onChange={e => update(Number(e.target.value))} />
  </div>
}

function Curve({ model: m, x, y }: { model: Model; x: number; y: number }) {
  const [label, unit, start, end, step] = m.x
  const count = Math.round((end - start) / step)
  const vals = Array.from({ length: count + 1 }, (_, i) => m.calc(start + i * step, y))
  const low = Math.min(0, ...vals)
  const high = Math.max(0, ...vals)
  const X = (n: number) => 8 + 304 * (n - start) / (end - start)
  const Y = (n: number) => 112 - 98 * (n - low) / (high - low || 1)
  const zero = Y(0)
  const cy = Y(m.calc(x, y))
  const cx = X(x)
  const points = vals.map((v, i) => X(start + i * step) + ',' + Y(v)).join(' ')
  const id = useId().replace(/:/g, '')
  const units = (v: number) => fmt(v) + ' ' + unit
  const vertical = (v: number) => fmt(v) + ' ' + m.unit
  return <div className="cl-plot" role="img"
    aria-label={m.result + ' saat ' + label + ' bergerak dari ' + units(start) + ' ke ' + units(end)
      + '. Nilai awal ' + vertical(vals[0]) + ', nilai pilihan ' + vertical(m.calc(x,y)) + ', nilai akhir ' + vertical(vals[count]) + '.'}>
    <div className="cl-scale"><span>{vertical(Math.max(...vals))}</span><span>{vertical(Math.min(...vals))}</span></div>
    <svg viewBox="0 0 320 126" fill="none" aria-hidden="true" width="320" height="126">
      <defs><linearGradient id={id} x2="0" y2="1">
        <stop stopColor="currentColor" stopOpacity=".24" /><stop offset="1" stopColor="currentColor" stopOpacity=".035" />
      </linearGradient></defs>
      {[14, 38.5, 63, 87.5, 112].map(t => <path key={t} d={'M8 '+t+'h304'} stroke="currentColor" strokeOpacity=".17" strokeDasharray="2 3" />)}
      <path d={'M8 '+zero+'h304'} stroke="currentColor" strokeOpacity=".55" />
      <polygon points={'8,' + zero + ' ' + points + ' 312,' + zero} fill={'url(#' + id + ')'} />
      <polyline points={points} stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" />
      <path d={'M'+cx+' 8V117'} stroke="currentColor" strokeDasharray="3 3" />
      <circle cx={cx} cy={cy} r="8" fill="var(--cl-hot)" opacity=".24" />
      <circle cx={cx} cy={cy} r="4.5" fill="var(--cl-hot)" stroke="var(--cl-bg)" strokeWidth="1.5" />
    </svg>
    <div className="cl-axis"><span>{units(start)}</span><span>{label}</span><span>{units(end)}</span></div>
  </div>
}

function Experiment({ model: m }: { model: Model }) {
  const [x, setX] = useState(m.x[5])
  const [y, setY] = useState(m.y[5])
  const [reference, setReference] = useState<[number, number] | null>(null)
  const value = m.calc(x, y)
  const baseline = reference && m.calc(...reference)
  const delta = baseline === null ? 0 : value - baseline
  const differenceUnit = m.unit === '%' ? 'poin persentase' : m.unit
  return <>
    <div className="cl-tools">
      <div className="cl-panel">
        <div className="cl-out">{m.result}<output aria-label={m.result} aria-live="polite">{fmt(value)} <small>{m.unit}</small></output></div>
        <Curve model={m} x={x} y={y} />
      </div>
      <div className="cl-controls">
        <Slider input={m.x} value={x} update={setX} />
        <Slider input={m.y} value={y} update={setY} />
        <div className="cl-actions">
          <button type="button" className="cl-reset" onClick={() => setReference([x,y])}>
            <Pin size={15} aria-hidden />{reference ? 'Ganti acuan' : 'Simpan acuan'}
          </button>
          <button type="button" className="cl-reset" onClick={() => { setX(m.x[5]); setY(m.y[5]); setReference(null) }}>
            <RotateCcw size={15} aria-hidden />Atur ulang
          </button>
        </div>
      </div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {reference && baseline !== null && <div className="cl-reference">
        <strong>Acuan {fmt(baseline)} {m.unit}</strong>
        <span>{m.x[0]} {fmt(reference[0])} {m.x[1]} · {m.y[0]} {fmt(reference[1])} {m.y[1]}</span>
        <b>{Math.abs(delta) < 0.0005 ? 'Hasil sama dengan acuan' :
          (delta > 0 ? 'Naik ' : 'Turun ') + fmt(Math.abs(delta)) + ' ' + differenceUnit}</b>
      </div>}
    </div>
    <div className="cl-reason">{m.explain(x,y,value)}</div>
  </>
}

function Fork({ lesson: d }: { lesson: Decision }) {
  const [choice, setChoice] = useState<number | null>(null)
  const result = choice === null ? null : d.options[choice]
  return <>
    <div className="cl-road">
      <strong>{d.start}</strong>
      <div className="cl-branches">
        {d.options.map(([action], i) => <button type="button" key={action}
          aria-pressed={choice === i} onClick={() => setChoice(i)}>
          <span>{String.fromCharCode(i + 65)}</span>{action}
        </button>)}
      </div>
    </div>
    <div className="cl-reason" aria-live="polite">
      {result ? <div key={choice}><b>{result[1]}</b> {result[2]}</div> : 'Pilih tindakan untuk melihat akibatnya. Coba jalur lain dan bandingkan alasannya.'}
    </div>
  </>
}

export function Lab({ lesson }: { lesson: Decision | Model }) {
  const id = useId()
  return <section className="concept-lab" aria-labelledby={id} id="concept-lab" tabIndex={-1}>
    <div className="cl-tag">{'calc' in lesson ? 'Eksperimen angka' : 'Ruang keputusan'} · Kasus simulasi</div>
    <div className="cl-title" role="heading" aria-level={2} id={id}>{lesson.title}</div>
    <div className="cl-intro">{lesson.prompt}</div>
    {'calc' in lesson ? <Experiment model={lesson} /> : <Fork lesson={lesson} />}
    <div className="cl-reflect"><b>Uji pemahaman</b> {lesson.tryNext}</div>
  </section>
}
