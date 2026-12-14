export const WORD_LIST = [
  'focus', 'brain', 'memory', 'speed', 'logic', 'sharp', 'think', 'spark', 'learn', 'agile',
  'habit', 'skill', 'clear', 'quick', 'train', 'solve', 'chess', 'pulse', 'power', 'prime',
  'craft', 'depth', 'drive', 'flash', 'glide', 'grace', 'guide', 'index', 'input', 'layer',
  'level', 'light', 'match', 'merit', 'model', 'nerve', 'nexus', 'novel', 'order', 'orbit',
  'panel', 'phase', 'pilot', 'pivot', 'plane', 'point', 'quest', 'quiet', 'range', 'rapid',
  'react', 'realm', 'relay', 'reset', 'ridge', 'route', 'scale', 'scope', 'score', 'sense',
  'shift', 'sight', 'smart', 'sound', 'space', 'stage', 'start', 'state', 'steady', 'stream',
  'stride', 'strong', 'surge', 'swift', 'sync', 'target', 'tempo', 'theme', 'trace', 'track',
  'trend', 'trial', 'trust', 'turbo', 'unity', 'value', 'vault', 'vector', 'verge', 'vigor',
  'vision', 'vital', 'vivid', 'voice', 'watch', 'wave', 'weave', 'wheel', 'width', 'yield',
  'zenith', 'matrix', 'signal', 'neural', 'method', 'system', 'pattern', 'insight', 'resolve', 'balance',
]

export const TYPING_DURATION_SECONDS = 60

export function pickRandomWord(excludeWords = []) {
  const excluded = new Set(excludeWords.filter(Boolean))
  const candidates = WORD_LIST.filter((word) => !excluded.has(word))
  const pool = candidates.length > 0 ? candidates : WORD_LIST
  return pool[Math.floor(Math.random() * pool.length)]
}
