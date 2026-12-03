import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SAMPLE_ADDRESSES } from '../data/api.js'

const SAMPLES = [
  { label: 'Deep', address: SAMPLE_ADDRESSES.deep },
  { label: 'Thin', address: SAMPLE_ADDRESSES.thin },
  { label: 'Very thin', address: SAMPLE_ADDRESSES.veryThin },
]

export default function TokenCheck() {
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    const value = address.trim()
    if (!value) {
      setError('Enter a token address to check.')
      return
    }
    setError('')
    navigate(`/token?address=${encodeURIComponent(value)}`)
  }

  return (
    <section className="card token-check" aria-labelledby="check-title">
      <div className="card-head">
        <h2 id="check-title">Check a single token</h2>
      </div>

      <form className="check-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="token-address">
          Token mint address
        </label>
        <div className="check-row">
          <input
            id="token-address"
            className="input"
            value={address}
            onChange={(event) => {
              setAddress(event.target.value)
              if (error) setError('')
            }}
            placeholder="Paste a token mint address"
            autoComplete="off"
            spellCheck="false"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'token-error token-hint' : 'token-hint'}
          />
          <button type="submit" className="btn btn-primary" disabled={!address.trim()}>
            Check
          </button>
        </div>

        {error && (
          <p id="token-error" className="form-error" role="alert">
            {error}
          </p>
        )}

        <p id="token-hint" className="card-foot">
          Try a sample:
        </p>
        <div className="sample-chips">
          {SAMPLES.map((sample) => (
            <button
              key={sample.label}
              type="button"
              className="chip"
              onClick={() => {
                setAddress(sample.address)
                setError('')
              }}
            >
              {sample.label}
            </button>
          ))}
        </div>
      </form>
    </section>
  )
}
