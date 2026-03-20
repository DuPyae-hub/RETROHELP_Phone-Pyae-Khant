import { useEffect, useState } from 'react'
import api from '../../api'
import TownshipSearch from '../dashboard-components/TownshipSearch'
import ArticleCard from '../dashboard-components/ArticleCard'
import AIChatbot from '../dashboard-components/AIChatbot'
import { useLocale } from '../../i18n'

export default function ClinicStaffDashboard() {
  const { t } = useLocale()

  const [resources, setResources] = useState([])
  const [receivedPills, setReceivedPills] = useState([])
  const [incomingNavigations, setIncomingNavigations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refetchAll = async () => {
    setLoading(true)
    setError(null)
    try {
      const [pillData, navData, resData] = await Promise.all([
        api.getIncomingDispenses().catch(() => []),
        api.getIncomingNavigations().catch(() => []),
        api.getResources().catch(() => []),
      ])

      setReceivedPills(Array.isArray(pillData) ? pillData : [])
      setIncomingNavigations(Array.isArray(navData) ? navData : [])
      setResources(Array.isArray(resData) ? resData : [])
    } catch {
      setError('Failed to load dashboard data.')
      setReceivedPills([])
      setIncomingNavigations([])
      setResources([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refetchAll()
  }, [])

  const markGiven = async (dispenseId) => {
    await api.markPillGiven(dispenseId)
    await refetchAll()
  }

  const createPillFromNavigation = async (navigationId) => {
    await api.createPillFromNavigation(navigationId)
    await refetchAll()
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold mb-7 text-charcoal">{t.clinicStaffDashboardTitle}</h2>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
            <h3 className="text-lg font-medium text-offwhite mb-3">{t.findArtCenter}</h3>
            <TownshipSearch allowRequest={false} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
            <h3 className="text-lg font-medium text-offwhite mb-3">{t.resourceLibrary}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {resources.length === 0 ? (
                <p className="text-sm text-offwhite/60">{t.noResourcesYet}</p>
              ) : (
                resources.map((r) => (
                  <ArticleCard key={r.id} title={r.title} excerpt={r.content} category={r.category} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid lg:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
          <h3 className="font-medium text-offwhite mb-3">{t.incomingPatientNavigation}</h3>

          {loading ? (
            <p className="text-sm text-offwhite/70">{t.loading}</p>
          ) : error ? (
            <p className="text-sm text-subtlered">{error}</p>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="text-offwhite/80 text-left">
                  <tr>
                    <th className="py-2">Patient</th>
                    <th>Start</th>
                    <th>ART Center</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {incomingNavigations.map((n) => (
                    <tr key={n.navigation_id} className="border-t border-offwhite/5">
                      <td className="py-3">{n.user?.nickname || n.user?.full_name || 'Unknown'}</td>
                      <td>{n.start_location || '-'}</td>
                      <td>{n.artCenter?.name || n.destination}</td>
                      <td className="py-2 text-right">
                        <button
                          onClick={() => createPillFromNavigation(n.navigation_id)}
                          className="px-3 py-2 bg-subtlered text-offwhite rounded-xl text-sm hover:brightness-110 transition whitespace-nowrap"
                        >
                          {t.createPillRequest}
                        </button>
                      </td>
                    </tr>
                  ))}

                  {incomingNavigations.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-4 text-sm text-offwhite/60">
                        {t.noIncomingNavigations}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white/5 border border-offwhite/10 rounded-2xl p-4">
          <h3 className="font-medium text-offwhite mb-3">{t.pillDispenseManagement}</h3>

          {loading ? (
            <p className="text-sm text-offwhite/70">{t.loading}</p>
          ) : error ? (
            <p className="text-sm text-subtlered">{error}</p>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="text-offwhite/80 text-left">
                  <tr>
                    <th className="py-2">Dispense ID</th>
                    <th>Patient</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {receivedPills.map((r) => (
                    <tr key={r.dispense_id} className="border-t border-offwhite/5">
                      <td className="py-3">{r.dispense_id}</td>
                      <td>{r.patient?.nickname || r.patient?.full_name || 'Unknown'}</td>
                      <td>{r.status}</td>
                      <td>{r.dispense_date || '-'}</td>
                      <td className="text-right py-2">
                        <button
                          onClick={() => markGiven(r.dispense_id)}
                          className="px-3 py-2 bg-subtlered text-offwhite rounded-xl text-sm hover:brightness-110 transition whitespace-nowrap"
                        >
                          {t.markGiven}
                        </button>
                      </td>
                    </tr>
                  ))}

                  {receivedPills.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-4 text-sm text-offwhite/60">
                        {t.noReceivedPills}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <AIChatbot />
    </div>
  )
}

