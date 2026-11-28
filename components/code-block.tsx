import type { ReactNode } from "react"

const KEYWORDS: Record<string, string[]> = {
  python: [
    "def", "class", "return", "import", "from", "as", "for", "in", "if", "else",
    "elif", "with", "async", "await", "self", "None", "True", "False", "assert",
    "lambda", "not", "and", "or",
  ],
  sql: [
    "CREATE", "VIEW", "AS", "SELECT", "FROM", "JOIN", "USING", "OVER", "PARTITION",
    "BY", "ORDER", "ROWS", "BETWEEN", "PRECEDING", "AND", "CURRENT", "ROW", "AVG",
  ],
  json: ["true", "false", "null"],
}

// comment | string | number | identifier
const TOKEN = /(#.*|--.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?(?:e-?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g

function highlightLine(line: string, lang: string): ReactNode[] {
  const keywords = new Set(KEYWORDS[lang] ?? [])
  const out: ReactNode[] = []
  let last = 0
  let n = 0
  for (const m of line.matchAll(TOKEN)) {
    const start = m.index ?? 0
    if (start > last) out.push(line.slice(last, start))
    const [text, comment, string, number, ident] = m
    if (comment) {
      out.push(<span key={n++} className="text-muted-foreground italic">{text}</span>)
    } else if (string) {
      out.push(<span key={n++} className="text-foreground/60">{text}</span>)
    } else if (number) {
      out.push(<span key={n++} className="text-foreground/80 underline decoration-dotted decoration-foreground/30 underline-offset-4">{text}</span>)
    } else if (ident && keywords.has(ident)) {
      out.push(<span key={n++} className="font-bold text-foreground">{text}</span>)
    } else if (ident && line[start + text.length] === "(") {
      out.push(<span key={n++} className="text-foreground">{text}</span>)
    } else {
      out.push(text)
    }
    last = start + text.length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

export function CodeBlock({
  code,
  lang,
  filename,
}: {
  code: string
  lang: string
  filename?: string
}) {
  const lines = code.split("\n")
  return (
    <figure className="overflow-hidden rounded-xl border bg-[oklch(0.11_0.004_80)] shadow-lg shadow-black/30">
      <figcaption className="flex items-center gap-3 border-b px-4 py-2.5 text-xs text-muted-foreground">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-foreground/20" />
          <span className="size-2.5 rounded-full bg-foreground/20" />
          <span className="size-2.5 rounded-full bg-foreground/20" />
        </span>
        <span className="flex-1 truncate">{filename ?? lang}</span>
        <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
          {lang}
        </span>
      </figcaption>
      <pre className="overflow-x-auto py-4 text-[13px] leading-6">
        <code className="grid">
          {lines.map((line, i) => (
            <span key={i} className="flex px-4 hover:bg-white/[0.03]">
              <span className="mr-4 w-5 shrink-0 select-none text-right text-muted-foreground/50">
                {i + 1}
              </span>
              <span className="whitespace-pre">{highlightLine(line, lang)}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
