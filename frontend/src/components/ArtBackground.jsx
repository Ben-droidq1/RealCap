/**
 * Fixed, decorative page background. It reuses the halftone architecture art
 * from the landing page, dimmed behind a dark scrim so data stays readable.
 * `variant` lets the landing hero show a little more of the artwork.
 */
export default function ArtBackground({ variant = 'default' }) {
  return <div className={`art-background art-background--${variant}`} aria-hidden="true" />
}
