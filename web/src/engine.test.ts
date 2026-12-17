import { describe, expect, it } from 'vitest'
import { catalog } from './catalog'
import { calculateReport, costForModel, type Workload } from './engine'

const workload = (overrides: Partial<Workload> = {}): Workload => ({
  id: 'line-1', name: 'Support chat', provider: 'openai', modelId: 'gpt-6.3-astra', requests: 40000,
  inputTokens: 1800, outputTokens: 450, task: 'Chat', quality: 'Good enough is fine', repeatedPrefix: 30, batchShare: 50,
  ...overrides,
})

describe('deterministic cost engine', () => {
  it('calculates monthly input and output cost from per-million prices', () => {
    const model = catalog.find((item) => item.id === 'gpt-6.2-sol')!
    expect(costForModel(workload(), model)).toBe(324)
  })

  it('selects a model that satisfies the frontier floor', () => {
    const report = calculateReport([workload({ quality: 'Must stay frontier' })])
    expect(report.lines[0].recommendation.tier).toBe('frontier')
  })

  it('does not claim caching savings when no input prefix repeats', () => {
    const report = calculateReport([workload({ repeatedPrefix: 0 })])
    expect(report.lines[0].levers.caching).toBe(0)
  })

  it('does not claim batch savings when no traffic can wait', () => {
    const report = calculateReport([workload({ batchShare: 0 })])
    expect(report.lines[0].levers.batch).toBe(0)
  })

  it('keeps the quality floor when recommending a model for agentic work', () => {
    const report = calculateReport([workload({ task: 'Agentic / multi-step', quality: 'Good enough is fine' })])
    expect(['balanced', 'frontier']).toContain(report.lines[0].recommendation.tier)
  })

  it('does not double-count sequential lever savings', () => {
    const report = calculateReport([workload()])
    const totalLevers = Object.values(report.lines[0].levers).reduce((sum, value) => sum + value, 0)
    expect(totalLevers).toBeCloseTo(report.lines[0].currentCost - report.lines[0].optimizedCost, 8)
  })

  it('does not route code generation traffic by default', () => {
    const report = calculateReport([workload({ task: 'Code generation' })])
    expect(report.lines[0].levers.routing).toBe(0)
  })
})
