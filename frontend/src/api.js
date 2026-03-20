const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api'

function getToken() {
  try {
    return localStorage.getItem('retrohelp_token')
  } catch {
    return null
  }
}

async function post(path, body) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(API_BASE + path, {
    method: 'POST',
    headers,
    body: JSON.stringify(body ?? {}),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw data
  }
  return data
}

async function get(path) {
  const token = getToken()
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  const res = await fetch(API_BASE + path, { method: 'GET', headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw data
  }
  return data
}

export function registerPatient(nickname, password) {
  return post('/auth/register/patient', { nickname, password })
}

export function registerStaff(full_name, clinic_verification_code, password, nickname = null) {
  return post('/auth/register/staff', { full_name, clinic_verification_code, password, nickname })
}

export function registerAdmin(nickname, admin_verification_code, password) {
  return post('/auth/register/admin', { nickname, admin_verification_code, password })
}

export function login(identifier, password) {
  return post('/auth/login', { identifier, password })
}

export function getArtCenters(q = '') {
  return get(`/artcenters/search?q=${encodeURIComponent(q)}`)
}

export function getResources() {
  return get('/resources')
}

export function createNavigation(art_center_id, start_location = '') {
  return post('/navigations', { art_center_id, start_location })
}

export function getIncomingNavigations() {
  return get('/navigations/incoming')
}

export function getPendingPillDispenses() {
  return get('/pill-dispenses/pending')
}

export function markPillReceived(id) {
  return post(`/pill-dispenses/${id}/mark-received`, {})
}

export function createPillFromNavigation(navigationId) {
  return post(`/pill-dispenses/from-navigation/${navigationId}`, {})
}

export function getIncomingDispenses() {
  return get('/pill-dispenses/incoming')
}

export function markPillGiven(id) {
  return post(`/pill-dispenses/${id}/mark-given`, {})
}

export function verifyArtCenter(id, is_verified) {
  return post(`/artcenters/${id}/verify`, { is_verified })
}

export function getAdminArtCenters() {
  return get('/admin/artcenters')
}

export function getAdminUsers() {
  return get('/admin/users')
}

export function getAdminMessages() {
  return get('/admin/messages')
}

export default {
  registerPatient,
  registerStaff,
  registerAdmin,
  login,
  getArtCenters,
  getResources,
  createNavigation,
  getIncomingNavigations,
  getPendingPillDispenses,
  markPillReceived,
  createPillFromNavigation,
  getIncomingDispenses,
  markPillGiven,
  verifyArtCenter,
  getAdminArtCenters,
  getAdminUsers,
  getAdminMessages,
}

