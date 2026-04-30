const DEFAULT_MAX_LINES = 3

export function splitWheelLabel(
  label: string,
  maxCharsPerLine: number,
  maxLines = DEFAULT_MAX_LINES,
) {
  const normalizedLabel = label.trim().replace(/\s+/g, ' ')

  if (!normalizedLabel) {
    return []
  }

  const safeMaxChars = Math.max(2, maxCharsPerLine)
  const lines: string[] = []

  for (const word of normalizedLabel.split(' ')) {
    if (lines.length >= maxLines) {
      break
    }

    if (word.length > safeMaxChars) {
      const chunks = chunkLongWord(word, safeMaxChars)

      for (const chunk of chunks) {
        if (lines.length >= maxLines) {
          break
        }

        lines.push(chunk)
      }

      continue
    }

    const lastLine = lines.at(-1)
    const candidate = lastLine ? `${lastLine} ${word}` : word

    if (!lastLine || candidate.length > safeMaxChars) {
      lines.push(word)
    } else {
      lines[lines.length - 1] = candidate
    }
  }

  return lines
}

function chunkLongWord(word: string, maxCharsPerLine: number) {
  const chunkSize = Math.max(1, maxCharsPerLine - 1)
  const chunks: string[] = []

  for (let index = 0; index < word.length; index += chunkSize) {
    chunks.push(`${word.slice(index, index + chunkSize)}…`)
  }

  return chunks
}
