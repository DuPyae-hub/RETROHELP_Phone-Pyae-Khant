import { useState } from 'react'
import { motion } from 'framer-motion'
import api from '../../api'
import { useLocale } from '../../i18n'

export default function TownshipSearch({ allowRequest = true }) {
  const { t } = useLocale()

  const [q, setQ] = useState('')
  const [startLocation, setStartLocation] = useState('')
  const [results, setResults] = useState([])
  const [err, setErr] = useState(null)
  const [msg, setMsg] = useState(null)
  const MotionDiv = motion.div

  const onSearch = async (e) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)

    try {
      const data = await api.getArtCenters(q)
      setResults(Array.isArray(data) ? data : [])
    } catch {
      setResults([])
      setErr('Failed to load ART Centers.')
    }
  }

  return (
    <div className="p-3 sm:p-4 bg-white/5 rounded-xl border border-offwhite/10">
      <form onSubmit={onSearch} className="flex flex-col sm:flex-row gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.townshipSearchPlaceholder}
          className="flex-1 px-3 py-2 rounded-xl bg-transparent border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
        />
        <button
          className="px-5 py-2 rounded-xl bg-subtlered text-offwhite hover:brightness-110 transition"
          type="submit"
        >
          Search
        </button>
      </form>

      {allowRequest && (
        <div className="mt-4">
          <label className="block text-xs text-offwhite/70 mb-1">{t.startLocationOptional}</label>
          <input
            value={startLocation}
            onChange={(e) => setStartLocation(e.target.value)}
            placeholder="e.g., Downtown, Ward 5"
            className="w-full px-3 py-2 rounded-xl bg-transparent border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
          />
        </div>
      )}

      {err && <p className="mt-3 text-sm text-subtlered">{err}</p>}
      {msg && <p className="mt-3 text-sm text-offwhite/80">{msg}</p>}

      <div className="mt-4">
        <div className="text-xs text-offwhite/60 mb-2">
          Results: {results.length}
        </div>
        <div className="space-y-2">
          {results.length === 0 && (
            <div className="text-sm text-offwhite/60">No results.</div>
          )}

          {results.map((r) => (
            <MotionDiv
              key={r.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="p-3 bg-white/5 rounded-xl border border-offwhite/10 flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-medium text-offwhite truncate">{r.name}</div>
                <div className="text-xs text-offwhite/70 mt-1">
                  {r.township || r.area ? `${r.township || ''} ${r.area || ''}`.trim() : 'Township/Area'}
                </div>
              </div>
              {allowRequest && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      setErr(null)
                      await api.createNavigation(r.id, startLocation)
                      setMsg(t.requestSubmitted)
                    } catch {
                      setErr('Failed to create navigation. Please sign in again.')
                    }
                  }}
                  className="px-3 py-1 bg-subtlered text-offwhite rounded-xl text-sm hover:brightness-110 transition whitespace-nowrap"
                >
                  {t.request}
                </button>
              )}
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  )
}

