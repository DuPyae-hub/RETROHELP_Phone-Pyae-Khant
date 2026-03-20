import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useLocale } from './i18n'

import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Footer from './components/Footer'

import PatientDashboard from './components/dashboards/PatientDashboard'
import ClinicStaffDashboard from './components/dashboards/ClinicStaffDashboard'
import AdminDashboard from './components/dashboards/AdminDashboard'

export default function App() {
  const { locale, toggle } = useLocale()

  const [userRole, setUserRole] = useState(() => {
    try {
      const stored = localStorage.getItem('retrohelp_user')
      if (!stored) return null
      return JSON.parse(stored)?.role ?? null
    } catch {
      return null
    }
  })

  const roleToDashboardPath = (role) => {
    const r = String(role || '').toLowerCase()
    if (r === 'patient') return '/dashboard/patient'
    if (r === 'clinicstaff' || r.includes('clinic')) return '/dashboard/clinic'
    if (r === 'admin') return '/dashboard/admin'
    return '/dashboard/patient'
  }

  const onRoleChange = (role) => setUserRole(role)

  return (
    <div className="font-inter bg-offwhite text-charcoal min-h-screen">
      <NavBar locale={locale} toggleLocale={toggle} onRoleChange={onRoleChange} />
      <main className="pt-20">
        <Routes>
          <Route
            path="/"
            element={
              userRole ? <Navigate to={roleToDashboardPath(userRole)} replace /> : <Hero />
            }
          />

          <Route
            path="/dashboard/patient"
            element={
              userRole && String(userRole).toLowerCase() === 'patient' ? (
                <PatientDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/dashboard/clinic"
            element={
              userRole && String(userRole).toLowerCase() === 'clinicstaff' ? (
                <ClinicStaffDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/dashboard/admin"
            element={
              userRole && String(userRole).toLowerCase() === 'admin' ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
