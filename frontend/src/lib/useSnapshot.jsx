import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { getSnapshot } from '../data/api.js'

const SnapshotContext = createContext(null)

/**
 * Load the snapshot once for the whole app so the header pill, dashboard and
 * footer all agree on placeholder state.
 */
export function SnapshotProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const started = useRef(false)

  const load = useCallback(() => {
    setState((current) => ({ ...current, status: 'loading', error: null }))
    getSnapshot()
      .then((data) => setState({ status: 'ready', data, error: null }))
      .catch((error) => setState({ status: 'error', data: null, error }))
  }, [])

  useEffect(() => {
    if (started.current) return
    started.current = true
    load()
  }, [load])

  const value = useMemo(() => ({ ...state, retry: load }), [state, load])

  return <SnapshotContext.Provider value={value}>{children}</SnapshotContext.Provider>
}

export function useSnapshot() {
  const context = useContext(SnapshotContext)
  if (!context) throw new Error('useSnapshot must be used inside SnapshotProvider')
  return context
}
