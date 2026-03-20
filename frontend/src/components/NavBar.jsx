import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Login from './Auth/Login'
import Register from './Auth/Register'

export default function NavBar({ locale, toggleLocale, onRoleChange }) {
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [userRole, setUserRole] = useState(() => {
    try {
      const stored = localStorage.getItem('retrohelp_user')
      if (!stored) return null
      return JSON.parse(stored)?.role ?? null
    } catch {
      return null
    }
  })

  const MotionDiv = motion.div

  const onSuccess = (role, token) => {
    setUserRole(role)
    try {
      if (token) localStorage.setItem('retrohelp_token', token)
      localStorage.setItem('retrohelp_user', JSON.stringify({ role }))
    } catch {
      /* ignore */
    }
    onRoleChange?.(role)
  }

  const onLogout = async () => {
    try {
      const token = localStorage.getItem('retrohelp_token')
      if (token) {
        await fetch((import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api') + '/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })
      }
    } catch {
      /* ignore */
    }

    try {
      localStorage.removeItem('retrohelp_user')
      localStorage.removeItem('retrohelp_token')
    } catch {
      /* ignore */
    }

    setUserRole(null)
    onRoleChange?.(null)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-charcoal/85 to-transparent backdrop-blur-md border-b border-offwhite/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-subtlered/20 border border-offwhite/10 flex items-center justify-center">
            <span className="text-offwhite font-bold">RH</span>
          </div>
          <div className="text-offwhite font-semibold tracking-wide">RetroHelp</div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            className="px-3 py-1 rounded-xl bg-offwhite/10 text-offwhite/90 hover:bg-offwhite/20 transition text-sm"
          >
            {locale === 'en' ? 'EN' : 'MY'}
          </button>

          {userRole ? (
            <div className="flex items-center gap-3">
              <div className="text-sm text-offwhite/80">{userRole}</div>
              <button
                onClick={onLogout}
                className="px-3 py-1 rounded-xl bg-offwhite/10 text-offwhite hover:bg-offwhite/20 transition text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 rounded-xl border border-offwhite/10 text-offwhite/90 hover:bg-offwhite/5 transition"
              >
                Sign in
              </button>
              <button
                onClick={() => setShowRegister(true)}
                className="px-4 py-2 rounded-xl bg-subtlered text-offwhite hover:brightness-110 transition"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showLogin && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Login
              onClose={() => setShowLogin(false)}
              onSuccess={(payload) => onSuccess(payload.role, payload.token)}
            />
          </MotionDiv>
        )}

        {showRegister && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Register
              onClose={() => setShowRegister(false)}
              onSuccess={(payload) => onSuccess(payload.role, payload.token)}
            />
          </MotionDiv>
        )}
      </AnimatePresence>
    </header>
  )
}

