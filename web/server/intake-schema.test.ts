import { describe, expect, it } from 'vitest'
import { intakeResponseSchema, normalizeIntake } from './intake-schema'

const validLine = {
  name: 'Support assistant', provider: 'openai', modelId: 'gpt-6.2-sol', requests: 40000,
  inputTokens: 1800, outputTokens: 450, task: 'Chat', quality: 'Good enough is fine',
  repeatedPrefix: 30, batchShare: 20, inferredFields: ['requests', 'inputTokens'],
}

describe('plain-English intake schema', () => {
  it('accepts a complete structured workload and keeps inferred field names', () => {
    const parsed = intakeResponseSchema.parse({ workloads: [validLine] })
    expect(parsed.workloads[0].inferredFields).toEqual(['requests', 'inputTokens'])
  })

  it('rejects invalid task labels, out-of-range volumes, and unexpected fields', () => {
    const parsed = intakeResponseSchema.safeParse({ workloads: [{ ...validLine, task: 'make up savings', requests: -1, surprise: true }] })
    expect(parsed.success).toBe(false)
  })

  it('maps an unknown model to the provider starter and marks that model inferred', () => {
    const [line] = normalizeIntake({ workloads: [{ ...validLine, modelId: 'unknown-model' }] })
    expect(line.modelId).toBe('gpt-6.3-astra')
    expect(line.inferred).toContain('modelId')
    expect(line.id).toBeTruthy()
  })
})
