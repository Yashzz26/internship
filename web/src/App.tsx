import { useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'
import './Results.css'
import { catalog, providers, type ProviderId } from './catalog'
import { calculateReport, type Report, type Workload } from './engine'

const STORAGE_KEY = 'modelmeter.workloads.v1'
const tasks = ['Chat', 'Classification / extraction', 'Summarisation', 'Code generation', 'RAG / Q&A', 'Agentic / multi-step']
const qualities = ['Must stay frontier', 'Good enough is fine', 'Cheapest that works']

function createWorkload(): Workload {
  return { id: crypto.randomUUID(), name: 'Support assistant', provider: 'openai', modelId: 'gpt-6.2-sol', requests: 40000, inputTokens: 1800, outputTokens: 450, task: 'Chat', quality: 'Good enough is fine', repeatedPrefix: 30, batchShare: 0 }
}

function validWorkloads(value: unknown): Workload[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 8) return null
  const clean: Workload[] = []
  for (const item of value) {
    if (typeof item !== 'object' || item === null) return null
    const row = item as Record<string, unknown>
    const model = catalog.find((candidate) => candidate.provider === row.provider && candidate.id === row.modelId)
    const limits: Record<string, number> = { requests: 1_000_000_000, inputTokens: 2_000_000, outputTokens: 200_000, repeatedPrefix: 100, batchShare: 100 }
    const numbersValid = Object.entries(limits).every(([field, limit]) => typeof row[field] === 'number' && Number.isFinite(row[field]) && Number(row[field]) >= 0 && Number(row[field]) <= limit)
    if (!model || typeof row.name !== 'string' || row.name.length > 80 || !numbersValid || !tasks.includes(String(row.task)) || !qualities.includes(String(row.quality))) return null
    clean.push({ ...createWorkload(), ...row, id: typeof row.id === 'string' ? row.id : crypto.randomUUID(), provider: model.provider, modelId: model.id } as Workload)
  }
  return clean
}

function readShared() {
  try {
    const encoded = new URLSearchParams(window.location.hash.slice(1)).get('report')
    if (!encoded) return null
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
    const payload = JSON.parse(new TextDecoder().decode(bytes)) as { v?: number; workloads?: unknown }
    return payload.v === 1 ? validWorkloads(payload.workloads) : null
  } catch {
    return null
  }
}

function readSaved(): Workload[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? validWorkloads(JSON.parse(raw)) ?? [createWorkload()] : [createWorkload()]
  } catch {
    return [createWorkload()]
  }
}

function money(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: Math.abs(value) < 10 ? 2 : 0 }).format(value)
}

function labelText(workload: Workload, key: string, label: string) {
  return <span className="field-caption">{label}{workload.inferred?.includes(key) && <em className="inferred-tag">AI inferred</em>}</span>
}

function encodeShare(workloads: Workload[]) {
  const publicRows = workloads.map(({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare }) => ({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare }))
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, id: crypto.randomUUID(), workloads: publicRows }))
  let binary = ''
  bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function LeverChart({ report }: { report: Report }) {
  const entries = [
    ['Model recommendation', report.levers.downgrade],
    ['Prompt caching', report.levers.caching],
    ['Batch pricing', report.levers.batch],
    ['Easy-task routing', report.levers.routing],
    ['Meterline capacity (assumed 20%)', report.levers.committed],
  ] as const
  const max = Math.max(1, ...entries.map(([, value]) => Math.abs(value)))
  return <div className="lever-chart">{entries.map(([label, value]) => <div className="lever-row" key={label}><div className="lever-label"><span>{label}</span><strong className={value < 0 ? 'negative-value' : ''}>{money(value)}<small> / mo</small></strong></div><div className="lever-track"><i className={value < 0 ? 'negative-bar' : ''} style={{ width: `${Math.max(value === 0 ? 0 : 2, Math.abs(value) / max * 100)}%` }} /></div></div>)}</div>
}

function Results({ report, onShare, onEmail }: { report: Report; onShare: () => void; onEmail: (email: string) => Promise<string> }) {
  const highSavings = report.monthlySavings > 1000
  const lowSavings = report.monthlySavings < 50
  const [email, setEmail] = useState('')
  const [emailMessage, setEmailMessage] = useState('')
  const [emailLoading, setEmailLoading] = useState(false)

  async function sendReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setEmailLoading(true); setEmailMessage('')
    try { setEmailMessage(await onEmail(email)) }
    catch (error) { setEmailMessage(error instanceof Error ? error.message : 'Email delivery is unavailable.') }
    finally { setEmailLoading(false) }
  }
  return <section className="results" id="results" aria-labelledby="results-title">
    <div className="results-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR COST CHECKUP</div><h2 id="results-title">A clearer view of your AI spend.</h2><p>Planning estimate from public list prices and the assumptions shown below.</p></div><button className="share-button" type="button" onClick={onShare}><span>↗</span> Copy share link</button></div>
    <div className="metric-grid"><article className="metric-card"><span>Current monthly spend</span><strong>{money(report.currentSpend)}</strong><small>At your selected models</small></article><article className="metric-card optimized"><span>Optimized monthly spend</span><strong>{money(report.optimizedSpend)}</strong><small>After sequential levers</small></article><article className="metric-card savings"><span>Potential annual savings</span><strong>{money(report.annualSavings)}</strong><small>{money(report.monthlySavings)} per month</small></article></div>
    {highSavings ? <div className="savings-message high"><strong>Worth a closer look.</strong><span>At more than $1,000/month in estimated savings, Meterline committed capacity may help turn the opportunity into a lower bill. This estimate assumes 20% off list price.</span></div> : lowSavings ? <div className="savings-message low"><strong>Your stack looks efficient.</strong><span>We estimate less than $50/month in savings with these assumptions. There may be little to optimize right now; keep an eye on price changes before switching models.</span></div> : <div className="savings-message"><strong>Optimization opportunity found.</strong><span>Review the quality trade-offs and validate recommendations with representative prompts before changing production traffic.</span></div>}
    <div className="results-columns"><article className="result-panel"><div className="panel-heading"><div><span className="panel-kicker">01 / LEVER IMPACT</span><h3>Where savings come from</h3></div><span className="panel-unit">per month</span></div><LeverChart report={report} /><p className="assumption-note">Applied in this order: cheapest model meeting a task-specific planning floor, cache estimates, supported batch discounts, easy-task routing, then a flat 20% capacity discount. Each step discounts only the remaining spend.</p><p className="assumption-note">Cache assumes a 90% hit rate on the repeated prefix. Routing assumes up to 30% of classification/summarisation, 20% of chat, and 15% of RAG requests are easy enough for the cheapest small model. Coding and agentic traffic are not routed by default.</p></article>
      <article className="result-panel"><div className="panel-heading"><div><span className="panel-kicker">02 / WORKLOAD DETAILS</span><h3>Recommended next steps</h3></div></div><div className="line-results">{report.lines.map((line) => <div className="line-result" key={line.workload.id}><div className="line-result-title"><div><strong>{line.workload.name}</strong><small>{line.workload.requests.toLocaleString()} requests / month</small></div><b>{money(line.savings)}<small> / mo saved</small></b></div><p className="model-switch"><span>{line.current.name}</span><i>→</i><span>{line.recommendation.name}</span></p><p className="recommendation-reason">{line.reason} {line.recommendation.tier !== line.current.tier && `Trade-off: a move from ${line.current.tier} to ${line.recommendation.tier} tier.`}</p><div className="option-grid">{line.options.map((option) => <div className="option-card" key={`${option.model.provider}-${option.model.id}`}><strong>{option.model.name}</strong><span>{option.model.tier} tier</span><small>{option.model.tier === 'frontier' ? 'Most capability; higher price' : option.model.tier === 'balanced' ? 'Capability and cost balance' : 'Lowest cost; validate quality'}</small><b>{money(option.monthlyCost)}<small> / mo</small></b></div>)}</div></div>)}</div></article>
    </div>
    <p className="report-footnote">These are directional estimates, not a quality guarantee or a provider quote. Confirm live pricing and test quality on your own workload. The share link includes workload details and estimates, but no email or company information.</p>
    <form className="email-report-card" onSubmit={sendReport}>
      <div><strong>Email this report to yourself</strong><p>We’ll send this link once. No marketing emails.</p></div>
      <label className="field">Email address<input type="email" autoComplete="email" maxLength={254} required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label className="email-consent"><input type="checkbox" required /> Send me this report link once. My email is stored only to deliver this message.</label>
      <button className="parse-button" type="submit" disabled={emailLoading}>{emailLoading ? 'Sending…' : 'Email my report'} <span>→</span></button>
      {emailMessage && <p className="intake-message" role="status">{emailMessage}</p>}
    </form>
  </section>
}

function App() {
  const sharedAtLoad = useMemo(() => readShared(), [])
  const [lines, setLines] = useState<Workload[]>(() => sharedAtLoad ?? readSaved())
  const [reviewRequired, setReviewRequired] = useState(false)
  const [showResults, setShowResults] = useState(Boolean(sharedAtLoad))
  const [description, setDescription] = useState('')
  const [intakeMessage, setIntakeMessage] = useState('')
  const [intakeLoading, setIntakeLoading] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const report = useMemo(() => reviewRequired ? null : calculateReport(lines), [lines, reviewRequired])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)) } catch { /* The estimator still works when storage is unavailable. */ }
  }, [lines])

  useEffect(() => {
    const id = new URLSearchParams(window.location.hash.slice(1)).get('shared')
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return
    fetch(`/api/reports/${id}`).then(async (response) => {
      if (!response.ok) throw new Error('This saved report is unavailable.')
      const parsed = validWorkloads(await response.json())
      if (!parsed) throw new Error('This saved report is invalid.')
      setLines(parsed); setShowResults(true); setReviewRequired(false)
      window.history.replaceState(null, '', window.location.pathname)
    }).catch((error: unknown) => setShareMessage(error instanceof Error ? error.message : 'This saved report is unavailable.'))
  }, [])

  function update(id: string, field: keyof Workload, value: string | number) {
    setLines((current) => current.map((line) => {
      if (line.id !== id) return line
      const next = { ...line, [field]: value, inferred: line.inferred?.filter((item) => item !== field) }
      if (field === 'provider') next.modelId = catalog.find((model) => model.provider === value)?.id ?? ''
      return next
    }))
  }

  async function parseDescription() {
    if (description.trim().length < 10) { setIntakeMessage('Add a little more detail (at least 10 characters), or fill in the form below.'); return }
    setIntakeLoading(true)
    setIntakeMessage('')
    try {
      const response = await fetch('/api/intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description }) })
      const result = await response.json() as { workloads?: unknown; error?: string }
      if (!response.ok) throw new Error(result.error || 'AI intake is unavailable. Use the manual form below.')
      const parsed = validWorkloads(result.workloads)
      if (!parsed) throw new Error('The extracted workload did not pass validation. Use the manual form below.')
      setLines(parsed)
      setReviewRequired(true)
      setShowResults(false)
      setIntakeMessage('Review the extracted fields below. AI-inferred values are labeled; edit anything that looks off before calculating.')
    } catch (error) {
      setIntakeMessage(error instanceof Error ? error.message : 'AI intake failed. You can still use the manual form below.')
    } finally {
      setIntakeLoading(false)
    }
  }

  async function shareReport() {
    let url: string
    try {
      const response = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ workloads: lines.map(({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare }) => ({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare })) }) })
      const result = await response.json() as { id?: string }
      if (!response.ok || !result.id) throw new Error('Saved share storage is not configured.')
      url = `${window.location.origin}/r/${result.id}`
    } catch {
      const encoded = encodeShare(lines)
      url = `${window.location.origin}${window.location.pathname}#report=${encoded}`
      window.history.replaceState(null, '', `#report=${encoded}`)
    }
    try {
      await navigator.clipboard.writeText(url)
      setShareMessage(url.includes('/r/') ? 'Saved share link copied. It contains workload details, not personal information.' : 'Private share link copied. Add database storage to create a saved link.')
    } catch {
      setShareMessage(url)
    }
  }

  async function emailReport(email: string) {
    const workloads = lines.map(({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare }) => ({ id, name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare }))
    const savedResponse = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ workloads }) })
    const saved = await savedResponse.json() as { id?: string; error?: string }
    if (!savedResponse.ok || !saved.id) throw new Error(saved.error ?? 'Report storage is not configured.')
    const sentResponse = await fetch(`/api/reports/${saved.id}/email`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, consent: true }) })
    const result = await sentResponse.json() as { message?: string; error?: string }
    if (!sentResponse.ok) throw new Error(result.error ?? 'Email delivery is unavailable.')
    return result.message ?? 'Report link sent once.'
  }

  return (
    <main className="shell">
      <header className="topbar"><a className="brand" href="#top" aria-label="ModelMeter home"><span className="brand-mark">m</span> modelmeter<span className="brand-period">.</span></a><span className="top-note"><span className="status-dot" />Free workload check</span></header>
      <section className="hero" id="top"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> THE LLM COST CHECKUP</div><h1>Your AI bill has<br /><span>room to breathe.</span></h1><p>Map the work your models do. See what it costs today, then find where a cheaper model could handle the job.</p><div className="hero-foot"><span className="avatar-stack"><i>✳</i><i>◌</i><i>↗</i></span><span>Built for teams shipping with AI</span></div></div><div className="hero-art" aria-hidden="true"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-orb"><span>↓</span></div><div className="art-card card-top"><span className="card-label">COST SIGNAL</span><strong>Find your<br />quiet spend.</strong><span className="sparkline">⌁⌁⌁⌁⌁</span></div><div className="art-card card-bottom"><span className="card-label">MODEL MIX</span><div className="bar-row"><i /><i /><i /></div><small>One workload at a time</small></div><span className="art-star">✳</span><span className="art-dot" /></div></section>

      <section className="builder" aria-labelledby="builder-title">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> START WITH THE WORKLOAD</div><h2 id="builder-title">What runs through your models?</h2><p>Add each kind of work you send to an LLM. We’ll map your monthly baseline.</p></div><div className="step-pill"><span>01</span> Workload <b>—</b><span className="muted-step">02 Results</span></div></div>

        <div className="intake-card"><div className="intake-heading"><span className="ai-spark">✳</span><div><strong>Describe it in plain English</strong><p>Gemini drafts fields for review when enabled. Don’t include secrets; cost calculations remain deterministic.</p></div><span className="optional-pill">OPTIONAL</span></div><textarea value={description} maxLength={2000} onChange={(event) => setDescription(event.target.value)} placeholder={'“We run a support bot on GPT-6.2 Sol, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.”'} aria-label="Describe your LLM workloads in plain English" /><div className="intake-actions"><span>{description.length}/2000 characters</span><button className="parse-button" type="button" disabled={intakeLoading} onClick={parseDescription}>{intakeLoading ? 'Extracting…' : 'Draft workloads'} <span>→</span></button></div>{intakeMessage && <p className="intake-message" role="status">{intakeMessage}</p>}</div>

        <div className="workloads">{lines.map((line, index) => {
          const modelOptions = catalog.filter((model) => model.provider === line.provider)
          const lineResult = report?.lines.find((result) => result.workload.id === line.id)
          return <article className="workload-card" key={line.id}><div className="card-heading"><span className="line-number">{String(index + 1).padStart(2, '0')}</span><input className="workload-name" aria-label="Workload name" value={line.name} onChange={(event) => update(line.id, 'name', event.target.value)} /><span className="line-estimate">{reviewRequired ? 'Review values first' : lineResult ? `${money(lineResult.currentCost)} / mo` : 'No price'}</span>{line.inferred?.length ? <span className="inferred-summary">AI inferred</span> : null}{lines.length > 1 && <button className="remove-button" type="button" aria-label={`Remove ${line.name}`} onClick={() => setLines((all) => all.filter((item) => item.id !== line.id))}>×</button>}</div>
            <div className="field-grid">
              <label className="field">{labelText(line, 'provider', 'Provider')}<select value={line.provider} onChange={(event) => update(line.id, 'provider', event.target.value as ProviderId)}>{providers.map((provider) => <option value={provider.id} key={provider.id}>{provider.label}</option>)}</select></label>
              <label className="field">{labelText(line, 'modelId', 'Current model')}<select value={line.modelId} onChange={(event) => update(line.id, 'modelId', event.target.value)}>{modelOptions.map((model) => <option value={model.id} key={model.id}>{model.name}</option>)}</select></label>
              <label className="field">{labelText(line, 'requests', 'Requests / month')}<input type="number" min="0" value={line.requests} onChange={(event) => update(line.id, 'requests', Number(event.target.value))} /></label>
              <label className="field">{labelText(line, 'inputTokens', 'Avg input tokens / request')}<input type="number" min="0" value={line.inputTokens} onChange={(event) => update(line.id, 'inputTokens', Number(event.target.value))} /></label>
              <label className="field">{labelText(line, 'outputTokens', 'Avg output tokens / request')}<input type="number" min="0" value={line.outputTokens} onChange={(event) => update(line.id, 'outputTokens', Number(event.target.value))} /></label>
              <label className="field">{labelText(line, 'task', 'Task type')}<select value={line.task} onChange={(event) => update(line.id, 'task', event.target.value)}>{tasks.map((task) => <option key={task}>{task}</option>)}</select></label>
              <label className="field">{labelText(line, 'quality', 'Quality requirement')}<select value={line.quality} onChange={(event) => update(line.id, 'quality', event.target.value)}>{qualities.map((quality) => <option key={quality}>{quality}</option>)}</select></label>
              <label className="field">{labelText(line, 'repeatedPrefix', 'Repeated input prefix')}<span className="input-suffix"><input type="number" min="0" max="100" value={line.repeatedPrefix} onChange={(event) => update(line.id, 'repeatedPrefix', Number(event.target.value))} /><b>%</b></span></label>
              <label className="field">{labelText(line, 'batchShare', 'Can wait up to 24 hours')}<span className="input-suffix"><input type="number" min="0" max="100" value={line.batchShare} onChange={(event) => update(line.id, 'batchShare', Number(event.target.value))} /><b>%</b></span></label>
            </div></article>
        })}</div>

        <div className="form-actions"><button className="add-button" type="button" onClick={() => setLines((all) => [...all, { ...createWorkload(), name: `Workload ${all.length + 1}` }])}><span>＋</span> Add another workload</button><span className="saved-note"><span className="saved-check">✓</span> Your inputs save on this device</span></div>
      </section>

      <section className="baseline" aria-live="polite"><div className="baseline-copy"><div className="eyebrow"><span className="eyebrow-line" /> YOUR STARTING POINT</div><h2>Today’s estimated spend</h2><p>{reviewRequired ? 'Review and confirm the extracted workload fields before calculating.' : 'Based on the list price for the model and usage you entered.'}</p></div><div className="baseline-total">{reviewRequired ? <strong className="review-prompt">Review inputs first</strong> : <><strong>{money(report!.currentSpend)}</strong><span>per month</span></>}</div><div className="baseline-rule" /><p className="baseline-caption">Continue to recommendations, savings levers, and model comparisons.</p><button className="analyze-button" type="button" onClick={() => { setReviewRequired(false); setShowResults(true); window.setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0) }}>{reviewRequired ? 'I’ve reviewed — calculate' : 'Analyze savings'} <span>↓</span></button></section>
      {showResults && report && <Results report={report} onShare={shareReport} onEmail={emailReport} />}{shareMessage && <p className="share-feedback" role="status">{shareMessage}</p>}
      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">m</span> modelmeter<span className="brand-period">.</span></a><span>Independent estimates. Your inputs stay in this browser.</span><span>Prices checked Dec 17, 2026</span></footer>
    </main>
  )
}

export default App
