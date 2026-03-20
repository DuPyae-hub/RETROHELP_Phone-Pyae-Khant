import { useEffect, useState } from 'react'
import api from '../../api'
import TownshipSearch from '../dashboard-components/TownshipSearch'
import ArticleCard from '../dashboard-components/ArticleCard'
import AIChatbot from '../dashboard-components/AIChatbot'
import { useLocale } from '../../i18n'

export default function PatientDashboard() {
  const { t } = useLocale()

  const [resources, setResources] = useState([])
  const [pendingPills, setPendingPills] = useState([])
  const [loadingPills, setLoadingPills] = useState(false)
  const [resourcesLoading, setResourcesLoading] = useState(true)

  const refetchPills = async () => {
    setLoadingPills(true)
    try {
      const data = await api.getPendingPillDispenses()
      setPendingPills(Array.isArray(data) ? data : [])
    } catch {
      setPendingPills([])
    } finally {
      setLoadingPills(false)
    }
  }

  useEffect(() => {
    ;(async () => {
      setResourcesLoading(true)
      try {
        const res = await api.getResources()
        setResources(Array.isArray(res) ? res : [])
      } catch {
        setResources([])
      } finally {
        setResourcesLoading(false)
      }
    })()

    refetchPills()
  }, [])

  const receivePill = async (dispenseId) => {
    await api.markPillReceived(dispenseId)
    await refetchPills()
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-7 text-charcoal">{t.patientDashboardTitle}</h2>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
            <h3 className="text-lg font-medium text-offwhite mb-3">{t.findArtCenter}</h3>
            <TownshipSearch />
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
            <h3 className="text-lg font-medium text-offwhite mb-3">{t.resourceLibrary}</h3>
            {resourcesLoading ? (
              <div className="text-offwhite/70 text-sm">{t.loading}</div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {resources.length === 0 && (
                  <p className="text-sm text-offwhite/60">{t.noResourcesYet}</p>
                )}
                {resources.map((r) => (
                  <ArticleCard
                    key={r.id}
                    title={r.title}
                    excerpt={r.content}
                    category={r.category}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 bg-white/5 border border-offwhite/10 rounded-2xl p-4">
        <h3 className="text-lg font-medium mb-3 text-offwhite">{t.myPillRequests}</h3>

        {loadingPills ? (
          <div className="text-offwhite/70 text-sm">{t.loading}</div>
        ) : (
          <>
            {pendingPills.length === 0 ? (
              <p className="text-sm text-offwhite/60">{t.noPendingPills}</p>
            ) : (
              <div className="space-y-3">
                {pendingPills.map((p) => (
                  <div key={p.dispense_id} className="p-3 bg-white/5 rounded-xl border border-offwhite/10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-medium text-offwhite">
                          {p.artCenter?.name || p.art_center_id || 'ART Center'}
                        </div>
                        <div className="text-sm text-offwhite/70 mt-1">Status: {p.status}</div>
                        <div className="text-sm text-offwhite/70 mt-1">
                          Date: {p.dispense_date || '-'}
                        </div>
                      </div>
                      <button
                        onClick={() => receivePill(p.dispense_id)}
                        className="px-4 py-2 bg-subtlered text-offwhite rounded-xl text-sm hover:brightness-110 transition whitespace-nowrap"
                      >
                        {t.receivePill}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <AIChatbot />
    </div>
  )
}

