export const STROOP_COLORS = [
  { id: 'red', label: 'Red', hex: '#f43f5e' },
  { id: 'blue', label: 'Blue', hex: '#3b82f6' },
  { id: 'green', label: 'Green', hex: '#10b981' },
  { id: 'yellow', label: 'Yellow', hex: '#facc15' },
  { id: 'purple', label: 'Purple', hex: '#a855f7' },
  { id: 'orange', label: 'Orange', hex: '#fb923c' },
]

export const GAME_DURATION_SECONDS = 60

function shuffleArray(items) {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Generates a Stroop round where the displayed word never matches the ink color,
 * paired with 4 shuffled answer options including the true ink color.
 */
export function generateStroopRound(previousInkId = null) {
  const inkCandidates = previousInkId
    ? STROOP_COLORS.filter((c) => c.id !== previousInkId)
    : STROOP_COLORS
  const inkColor = inkCandidates[Math.floor(Math.random() * inkCandidates.length)]

  const wordCandidates = STROOP_COLORS.filter((c) => c.id !== inkColor.id)
  const wordColor = wordCandidates[Math.floor(Math.random() * wordCandidates.length)]

  const distractors = shuffleArray(
    STROOP_COLORS.filter((c) => c.id !== inkColor.id)
  ).slice(0, 3)

  const options = shuffleArray([inkColor, ...distractors])

  return {
    word: wordColor.label.toUpperCase(),
    wordColorId: wordColor.id,
    inkColor,
    options,
  }
}
