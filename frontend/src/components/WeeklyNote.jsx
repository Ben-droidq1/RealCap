import { useEffect, useState } from 'react'
import { copyText } from '../lib/clipboard.js'

export default function WeeklyNote({ note, onDownload, downloading, shareError }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  if (!note) return null

  async function handleCopy() {
    const ok = await copyText(note.copyText)
    setCopied(ok)
    setCopyError(!ok)
  }

  return (
    <section className="card note" aria-labelledby="note-title">
      <div className="card-head">
        <h2 id="note-title">The weekly note</h2>
        <span className="card-tag">Auto-written</span>
      </div>

      <p className="note-text">
        {note.parts.map((part, index) =>
          part.kind ? (
            <span key={index} className={part.kind === 'num' ? 'hl-num' : 'hl-name'}>
              {part.text}
            </span>
          ) : (
            <span key={index}>{part.text}</span>
          ),
        )}
      </p>

      <div className="note-actions">
        <button type="button" className="btn btn-primary" onClick={handleCopy}>
          {copied ? 'Copied' : 'Copy as X post'}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? 'Weekly note copied to clipboard' : ''}
        </span>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onDownload}
          disabled={downloading}
        >
          {downloading ? 'Exporting…' : 'Download share card'}
        </button>
      </div>

      {copyError && (
        <p className="form-error" role="alert">
          Could not copy. Select the note and copy it manually.
        </p>
      )}
      {shareError && (
        <p className="form-error" role="alert">
          Could not export the card. Try again.
        </p>
      )}
    </section>
  )
}
