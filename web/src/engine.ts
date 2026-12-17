import { catalog, type Model } from './catalog'

export type Workload = {
  id: string
  name: string
  provider: string
  modelId: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: string
  quality: string
  repeatedPrefix: number
  batchShare: number
  inferred?: string[]
}

export type LeverBreakdown = {
  downgrade: number
  caching: number
  batch: number
  routing: number
  committed: number
}

export type LineResult = {
  workload: Workload
  current: Model
  recommendation: Model
  currentCost: number
  recommendedCost: number
  optimizedCost: number
  savings: number
  levers: LeverBreakdown
  options: { model: Model; monthlyCost: number }[]
  reason: string
  routedShare: number
  cacheHitRate: number
}

export type Report = {
  lines: LineResult[]
  currentSpend: number
  optimizedSpend: number
  monthlySavings: number
  annualSavings: number
  levers: LeverBreakdown
}

const tierRank: Record<Model['tier'], number> = { small: 1, balanced: 2, frontier: 3 }
const routeShares: Record<string, number> = {
  'Classification / extraction': 0.3,
  Summarisation: 0.3,
  Chat: 0.2,
  'RAG / Q&A': 0.15,
}
const CACHE_HIT_RATE = 0.9

function qualityFloor(workload: Workload) {
  if (workload.quality === 'Must stay frontier') return 3
  if (workload.quality === 'Cheapest that works') return 1
  return ['Code generation', 'RAG / Q&A', 'Agentic / multi-step'].includes(workload.task) ? 2 : 1
}

export function costForModel(workload: Workload, model: Model) {
  if (model.inputUsdPerMillion === null || model.outputUsdPerMillion === null) return Infinity
  const requests = Math.max(0, workload.requests)
  const inputTokens = Math.max(0, workload.inputTokens)
  const outputTokens = Math.max(0, workload.outputTokens)
  return requests * (inputTokens * model.inputUsdPerMillion + outputTokens * model.outputUsdPerMillion) / 1_000_000
}

function cachedCost(workload: Workload, model: Model, baseline: number) {
  if (model.cachedInputUsdPerMillion === undefined || model.cacheWriteUsdPerMillion === undefined || model.inputUsdPerMillion === null) return { cost: baseline, savings: 0 }
  const repeatedShare = Math.min(100, Math.max(0, workload.repeatedPrefix)) / 100
  const repeatedPrefixTokens = Math.max(0, workload.requests) * Math.max(0, workload.inputTokens) * repeatedShare
  const expectedCachedRate = CACHE_HIT_RATE * model.cachedInputUsdPerMillion + (1 - CACHE_HIT_RATE) * model.cacheWriteUsdPerMillion
  const savings = Math.max(0, repeatedPrefixTokens * (model.inputUsdPerMillion - expectedCachedRate) / 1_000_000)
  return { cost: Math.max(0, baseline - savings), savings }
}

function breakdown(workload: Workload): LineResult | null {
  const current = catalog.find((model) => model.provider === workload.provider && model.id === workload.modelId)
  if (!current) return null
  const currentCost = costForModel(workload, current)
  const floor = qualityFloor(workload)
  const options = catalog
    .filter((model) => tierRank[model.tier] >= floor)
    .map((model) => ({ model, monthlyCost: costForModel(workload, model) }))
    .filter((option) => Number.isFinite(option.monthlyCost))
    .sort((a, b) => a.monthlyCost - b.monthlyCost)
  const recommendation = options[0]?.model ?? current
  const recommendedCost = costForModel(workload, recommendation)
  const downgrade = currentCost - recommendedCost

  // Each lever acts on the remaining bill after the previous lever, so its savings aren't counted twice.
  const cache = cachedCost(workload, recommendation, recommendedCost)
  const eligibleBatchShare = recommendation.batchDiscount ? Math.min(100, Math.max(0, workload.batchShare)) / 100 : 0
  const batch = cache.cost * eligibleBatchShare * (recommendation.batchDiscount ?? 0)
  const afterBatch = cache.cost - batch
  const requestedRouteShare = routeShares[workload.task] ?? 0
  const routedShare = floor >= 3 ? 0 : requestedRouteShare
  const smallest = catalog.filter((model) => model.tier === 'small').map((model) => ({ model, cost: costForModel(workload, model) })).sort((a, b) => a.cost - b.cost)[0]
  const smallToRecommendedRatio = smallest && recommendedCost > 0 ? Math.min(1, smallest.cost / recommendedCost) : 1
  const routing = afterBatch * routedShare * (1 - smallToRecommendedRatio)
  const afterRouting = afterBatch - routing
  const committed = afterRouting * 0.2
  const optimizedCost = Math.max(0, afterRouting - committed)
  const levers = { downgrade, caching: cache.savings, batch, routing, committed }
  const sameModel = recommendation.id === current.id && recommendation.provider === current.provider
  const reason = sameModel
    ? `This is already the lowest-priced listed option that meets the ${recommendation.tier} planning floor for ${workload.task.toLowerCase()}.`
    : `${recommendation.name} is the lowest-priced listed option at the ${recommendation.tier} planning floor for ${workload.task.toLowerCase()}; evaluate it on your own examples before switching.`

  return { workload, current, recommendation, currentCost, recommendedCost, optimizedCost, savings: currentCost - optimizedCost, levers, options: options.slice(0, 3), reason, routedShare, cacheHitRate: CACHE_HIT_RATE }
}

export function calculateReport(workloads: Workload[]): Report {
  const lines = workloads.map(breakdown).filter((line): line is LineResult => line !== null)
  const sum = (key: keyof LeverBreakdown) => lines.reduce((total, line) => total + line.levers[key], 0)
  const currentSpend = lines.reduce((total, line) => total + line.currentCost, 0)
  const optimizedSpend = lines.reduce((total, line) => total + line.optimizedCost, 0)
  const levers = { downgrade: sum('downgrade'), caching: sum('caching'), batch: sum('batch'), routing: sum('routing'), committed: sum('committed') }
  const monthlySavings = currentSpend - optimizedSpend
  return { lines, currentSpend, optimizedSpend, monthlySavings, annualSavings: monthlySavings * 12, levers }
}

