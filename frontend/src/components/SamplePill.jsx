export default function SamplePill({ show }) {
  if (!show) return null
  return (
    <span
      className="sample-pill"
      title="This screen uses placeholder data; the live pipeline will replace it."
    >
      <span className="sample-dot" aria-hidden="true" />
      <span className="sample-label">
        Sample<span className="sample-extra"> data</span>
      </span>
    </span>
  )
}
