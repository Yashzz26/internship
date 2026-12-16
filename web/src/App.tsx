import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { catalog, providers, type ProviderId } from './catalog'

type Workload = {
  id: string
  name: string
  provider: ProviderId
  modelId: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: string
  quality: string
  repeatedPrefix: number
  batchShare: number
}

const STORAGE_KEY = 'modelmeter.workloads.v1'
const tasks = ['Chat', 'Classification / extraction', 'Summarisation', 'Code generation', 'RAG / Q&A', 'Agentic / multi-step']
const qualities = ['Must stay frontier', 'Good enough is fine', 'Cheapest that works']

function createWorkload(): Workload {
  return { id: crypto.randomUUID(), name: 'Support assistant', provider: 'openai', modelId: 'gpt-6.2-sol', requests: 40000, inputTokens: 1800, outputTokens: 450, task: 'Chat', quality: 'Good enough is fine', repeatedPrefix: 30, batchShare: 0 }
}

function readSaved(): Workload[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const value: unknown = raw ? JSON.parse(raw) : null
    if (!Array.isArray(value)) return [createWorkload()]
    return value.filter((item): item is Workload => typeof item === 'object' && item !== null && 'id' in item && 'modelId' in item)
      .map((item) => ({ ...createWorkload(), ...item, id: String(item.id) }))
  } catch {
    return [createWorkload()]
  }
}

function monthlyCost(line: Workload) {
  const model = catalog.find((item) => item.provider === line.provider && item.id === line.modelId)
  if (!model || model.inputUsdPerMillion === null || model.outputUsdPerMillion === null) return null
  return (line.requests * (line.inputTokens * model.inputUsdPerMillion + line.outputTokens * model.outputUsdPerMillion)) / 1_000_000
}

function money(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: value < 10 ? 2 : 0 }).format(value)
}

function App() {
  const [lines, setLines] = useState<Workload[]>(readSaved)
  const total = useMemo(() => lines.reduce<number | null>((sum, line) => {
    const cost = monthlyCost(line)
    return cost === null || sum === null ? null : sum + cost
  }, 0), [lines])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines])

  function update(id: string, field: keyof Workload, value: string | number) {
    setLines((current) => current.map((line) => {
      if (line.id !== id) return line
      const next = { ...line, [field]: value }
      if (field === 'provider') next.modelId = catalog.find((model) => model.provider === value)?.id ?? ''
      return next
    }))
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="ModelMeter home"><span className="brand-mark">m</span> modelmeter<span className="brand-period">.</span></a>
        <span className="top-note"><span className="status-dot" />Free workload check</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE LLM COST CHECKUP</div>
          <h1>Your AI bill has<br /><span>room to breathe.</span></h1>
          <p>Map the work your models do. See what it costs today, then find where a cheaper model could handle the job.</p>
          <div className="hero-foot"><span className="avatar-stack"><i>✳</i><i>◌</i><i>↗</i></span><span>Built for teams shipping with AI</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-orb"><span>↓</span></div>
          <div className="art-card card-top"><span className="card-label">COST SIGNAL</span><strong>Find your<br />quiet spend.</strong><span className="sparkline">⌁⌁⌁⌁⌁</span></div>
          <div className="art-card card-bottom"><span className="card-label">MODEL MIX</span><div className="bar-row"><i /><i /><i /></div><small>One workload at a time</small></div>
          <span className="art-star">✳</span><span className="art-dot" />
        </div>
      </section>

      <section className="builder" aria-labelledby="builder-title">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> START WITH THE WORKLOAD</div><h2 id="builder-title">What runs through your models?</h2><p>Add each kind of work you send to an LLM. We’ll map your monthly baseline.</p></div>
          <div className="step-pill"><span>01</span> Workload <b>—</b><span className="muted-step">02 Results</span></div>
        </div>

        <div className="workloads">
          {lines.map((line, index) => {
            const modelOptions = catalog.filter((model) => model.provider === line.provider)
            const cost = monthlyCost(line)
            return (
              <article className="workload-card" key={line.id}>
                <div className="card-heading"><span className="line-number">0{index + 1}</span><input className="workload-name" aria-label="Workload name" value={line.name} onChange={(event) => update(line.id, 'name', event.target.value)} /><span className="line-estimate">{cost === null ? 'Price unavailable' : `${money(cost)} / mo`}</span>{lines.length > 1 && <button className="remove-button" type="button" aria-label={`Remove ${line.name}`} onClick={() => setLines((all) => all.filter((item) => item.id !== line.id))}>×</button>}</div>
                <div className="field-grid">
                  <label className="field"><span>Provider</span><select value={line.provider} onChange={(event) => update(line.id, 'provider', event.target.value)}>{providers.map((provider) => <option value={provider.id} key={provider.id}>{provider.label}</option>)}</select></label>
                  <label className="field"><span>Current model</span><select value={line.modelId} onChange={(event) => update(line.id, 'modelId', event.target.value)}>{modelOptions.map((model) => <option value={model.id} key={model.id}>{model.name}</option>)}</select></label>
                  <label className="field"><span>Requests / month</span><input type="number" min="0" value={line.requests} onChange={(event) => update(line.id, 'requests', Number(event.target.value))} /></label>
                  <label className="field"><span>Avg input tokens / request</span><input type="number" min="0" value={line.inputTokens} onChange={(event) => update(line.id, 'inputTokens', Number(event.target.value))} /></label>
                  <label className="field"><span>Avg output tokens / request</span><input type="number" min="0" value={line.outputTokens} onChange={(event) => update(line.id, 'outputTokens', Number(event.target.value))} /></label>
                  <label className="field"><span>Task type</span><select value={line.task} onChange={(event) => update(line.id, 'task', event.target.value)}>{tasks.map((task) => <option key={task}>{task}</option>)}</select></label>
                  <label className="field"><span>Quality requirement</span><select value={line.quality} onChange={(event) => update(line.id, 'quality', event.target.value)}>{qualities.map((quality) => <option key={quality}>{quality}</option>)}</select></label>
                  <label className="field"><span>Repeated input prefix</span><span className="input-suffix"><input type="number" min="0" max="100" value={line.repeatedPrefix} onChange={(event) => update(line.id, 'repeatedPrefix', Number(event.target.value))} /><b>%</b></span></label>
                  <label className="field"><span>Can wait up to 24 hours</span><span className="input-suffix"><input type="number" min="0" max="100" value={line.batchShare} onChange={(event) => update(line.id, 'batchShare', Number(event.target.value))} /><b>%</b></span></label>
                </div>
              </article>
            )
          })}
        </div>

        <div className="form-actions"><button className="add-button" type="button" onClick={() => setLines((all) => [...all, { ...createWorkload(), name: `Workload ${all.length + 1}` }])}><span>＋</span> Add another workload</button><span className="saved-note"><span className="saved-check">✓</span> Your inputs save on this device</span></div>
      </section>

      <section className="baseline" aria-live="polite">
        <div className="baseline-copy"><div className="eyebrow"><span className="eyebrow-line" /> YOUR STARTING POINT</div><h2>Today’s estimated spend</h2><p>Based on the list price for the model and usage you entered.</p></div>
        <div className="baseline-total">{total === null ? <span className="price-missing">Choose a model with published pricing</span> : <><strong>{money(total)}</strong><span>per month</span></>}</div>
        <div className="baseline-rule" /><p className="baseline-caption">Next: model fit, caching, batch pricing, and routing opportunities.</p>
      </section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">m</span> modelmeter<span className="brand-period">.</span></a><span>Independent estimates. Your usage stays in this browser.</span><span>Prices checked Dec 16, 2026</span></footer>
    </main>
  )
}

export default App
