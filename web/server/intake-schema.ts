import { z } from 'zod'
import { catalog, providers } from '../src/catalog.js'

const tasks = ['Chat', 'Classification / extraction', 'Summarisation', 'Code generation', 'RAG / Q&A', 'Agentic / multi-step'] as const
const qualities = ['Must stay frontier', 'Good enough is fine', 'Cheapest that works'] as const
const fields = ['name', 'provider', 'modelId', 'requests', 'inputTokens', 'outputTokens', 'task', 'quality', 'repeatedPrefix', 'batchShare'] as const
const providerIds = providers.map((provider) => provider.id) as [string, ...string[]]

export const intakeResponseSchema = z.object({
  workloads: z.array(z.object({
    name: z.string().trim().min(1).max(80),
    provider: z.enum(providerIds),
    modelId: z.string().trim().min(1).max(80),
    requests: z.number().finite().int().min(0).max(1_000_000_000),
    inputTokens: z.number().finite().int().min(0).max(2_000_000),
    outputTokens: z.number().finite().int().min(0).max(200_000),
    task: z.enum(tasks),
    quality: z.enum(qualities),
    repeatedPrefix: z.number().finite().min(0).max(100),
    batchShare: z.number().finite().min(0).max(100),
    inferredFields: z.array(z.enum(fields)).max(10),
  }).strict()).min(1).max(8),
}).strict()

export const intakeJsonSchema = {
  type: 'object', additionalProperties: false, required: ['workloads'], properties: {
    workloads: { type: 'array', minItems: 1, maxItems: 8, items: {
      type: 'object', additionalProperties: false,
      required: ['name', 'provider', 'modelId', 'requests', 'inputTokens', 'outputTokens', 'task', 'quality', 'repeatedPrefix', 'batchShare', 'inferredFields'],
      properties: {
        name: { type: 'string' }, provider: { type: 'string', enum: providerIds }, modelId: { type: 'string' },
        requests: { type: 'integer' }, inputTokens: { type: 'integer' }, outputTokens: { type: 'integer' },
        task: { type: 'string', enum: tasks }, quality: { type: 'string', enum: qualities },
        repeatedPrefix: { type: 'number' }, batchShare: { type: 'number' },
        inferredFields: { type: 'array', items: { type: 'string', enum: fields } },
      },
    } },
  },
} as const

export function normalizeIntake(value: unknown) {
  const result = intakeResponseSchema.parse(value)
  return result.workloads.map((workload) => {
    const inferred = new Set(workload.inferredFields)
    const modelIsValid = catalog.some((model) => model.provider === workload.provider && model.id === workload.modelId)
    const modelId = modelIsValid ? workload.modelId : catalog.find((model) => model.provider === workload.provider)!.id
    if (!modelIsValid) inferred.add('modelId')
    return { ...workload, id: crypto.randomUUID(), modelId, inferred: [...inferred] }
  })
}
