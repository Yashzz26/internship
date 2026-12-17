export type ProviderId = 'openai' | 'anthropic' | 'google' | 'mistral' | 'deepseek' | 'groq'
export type Model = {
  provider: ProviderId
  id: string
  name: string
  tier: 'frontier' | 'balanced' | 'small'
  inputUsdPerMillion: number | null
  outputUsdPerMillion: number | null
  cachedInputUsdPerMillion?: number
  cacheWriteUsdPerMillion?: number
  batchDiscount?: number
  source: string
}

export const providers: { id: ProviderId; label: string }[] = [
  { id: 'openai', label: 'OpenAI' },
  { id: 'anthropic', label: 'Anthropic' },
  { id: 'google', label: 'Google Gemini' },
  { id: 'mistral', label: 'Mistral' },
  { id: 'deepseek', label: 'DeepSeek' },
  { id: 'groq', label: 'Groq (open-weight)' },
]

// USD per 1M tokens. This is a first-pass, standard-text price catalogue;
// bulk/priority, long-context and region-specific rates are not included yet.
export const catalog: Model[] = [
  { provider: 'openai', id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', tier: 'frontier', inputUsdPerMillion: 8, outputUsdPerMillion: 40, cachedInputUsdPerMillion: 0.4, cacheWriteUsdPerMillion: 10, batchDiscount: 0.5, source: 'https://developers.openai.com/api/docs/pricing' },
  { provider: 'openai', id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', tier: 'balanced', inputUsdPerMillion: 2, outputUsdPerMillion: 10, cachedInputUsdPerMillion: 0.1, cacheWriteUsdPerMillion: 2.5, batchDiscount: 0.5, source: 'https://developers.openai.com/api/docs/pricing' },
  { provider: 'openai', id: 'gpt-6-luna', name: 'GPT-6 Luna', tier: 'small', inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.5, cachedInputUsdPerMillion: 0.01, cacheWriteUsdPerMillion: 0.125, batchDiscount: 0.5, source: 'https://developers.openai.com/api/docs/pricing' },
  { provider: 'anthropic', id: 'claude-fable-5-2', name: 'Claude Fable 5.2', tier: 'frontier', inputUsdPerMillion: 8, outputUsdPerMillion: 40, cachedInputUsdPerMillion: 0.2, cacheWriteUsdPerMillion: 10, batchDiscount: 0.5, source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { provider: 'anthropic', id: 'claude-sonnet-5-5', name: 'Claude Sonnet 5.5', tier: 'balanced', inputUsdPerMillion: 2, outputUsdPerMillion: 10, cachedInputUsdPerMillion: 0.1, cacheWriteUsdPerMillion: 2.5, batchDiscount: 0.5, source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { provider: 'anthropic', id: 'claude-haiku-5-5', name: 'Claude Haiku 5.5', tier: 'small', inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.5, cachedInputUsdPerMillion: 0.01, cacheWriteUsdPerMillion: 0.125, batchDiscount: 0.5, source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { provider: 'google', id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro Preview', tier: 'frontier', inputUsdPerMillion: 2, outputUsdPerMillion: 12, batchDiscount: 0.5, source: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { provider: 'google', id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', tier: 'balanced', inputUsdPerMillion: 0.75, outputUsdPerMillion: 3.75, batchDiscount: 0.5, source: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { provider: 'google', id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash-Lite', tier: 'small', inputUsdPerMillion: 0.3, outputUsdPerMillion: 2.5, batchDiscount: 0.5, source: 'https://ai.google.dev/gemini-api/docs/pricing' },
  { provider: 'mistral', id: 'mistral-large-4', name: 'Mistral Large 4', tier: 'frontier', inputUsdPerMillion: 0.7, outputUsdPerMillion: 2.1, cachedInputUsdPerMillion: 0.07, cacheWriteUsdPerMillion: 0.7, batchDiscount: 0.5, source: 'https://docs.mistral.ai/inference/pricing' },
  { provider: 'mistral', id: 'mistral-small-2603', name: 'Mistral Small 4', tier: 'balanced', inputUsdPerMillion: 0.15, outputUsdPerMillion: 0.6, batchDiscount: 0.5, source: 'https://docs.mistral.ai/inference/pricing' },
  { provider: 'mistral', id: 'ministral-3b', name: 'Ministral 3 (3B)', tier: 'small', inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.1, batchDiscount: 0.5, source: 'https://docs.mistral.ai/inference/pricing' },
  { provider: 'deepseek', id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro (peak rate)', tier: 'frontier', inputUsdPerMillion: 1.32, outputUsdPerMillion: 3.96, cachedInputUsdPerMillion: 0.044, cacheWriteUsdPerMillion: 1.32, source: 'https://api-docs.deepseek.com/quick_start/pricing/' },
  { provider: 'deepseek', id: 'deepseek-flash', name: 'DeepSeek V4.1 Flash (peak rate)', tier: 'small', inputUsdPerMillion: 0.3, outputUsdPerMillion: 1.2, cachedInputUsdPerMillion: 0.006, cacheWriteUsdPerMillion: 0.3, source: 'https://api-docs.deepseek.com/quick_start/pricing/' },
  // DeepSeek currently publishes two API model families, so no third direct model is fabricated.
  { provider: 'groq', id: 'openai/gpt-oss-120b', name: 'GPT OSS 120B', tier: 'frontier', inputUsdPerMillion: 0.15, outputUsdPerMillion: 0.6, source: 'https://console.groq.com/docs/models' },
  { provider: 'groq', id: 'qwen/qwen3.6-27b', name: 'Qwen 3.6 27B', tier: 'balanced', inputUsdPerMillion: 0.6, outputUsdPerMillion: 3, source: 'https://console.groq.com/docs/models' },
  { provider: 'groq', id: 'openai/gpt-oss-20b', name: 'GPT OSS 20B', tier: 'small', inputUsdPerMillion: 0.075, outputUsdPerMillion: 0.3, source: 'https://console.groq.com/docs/models' },
]
