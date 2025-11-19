import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../api/authApi'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({
    usernameOrEmail: '',
    password: ''
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await authApi.login(form)
      const data = res.data
      if (data.success && data.token) {
        const userData = {
          id: data.userId,
          username: data.username,
          role: data.role,
          fullName: data.fullName || data.username
        }
        login(userData, data.token)
        navigate(from, { replace: true })
      } else {
        setError('Invalid login response from server.')
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed. Please check your credentials.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-card border border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-1">
          Sign in to ClinicCare
        </h2>
        <p className="text-xs text-clinic-muted mb-4">
          Use your staff account (Admin / Doctor / Receptionist).
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="label-text">Username or Email</label>
            <input
              name="usernameOrEmail"
              className="input-field w-full mt-1"
              placeholder="e.g. admin or admin@example.com"
              value={form.usernameOrEmail}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Password</label>
            <input
              type="password"
              name="password"
              className="input-field w-full mt-1"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {error && (
          <div className="mt-3 text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <p className="text-[11px] text-clinic-muted mt-4 leading-snug">
          Tip: First call <span className="font-semibold">/api/auth/register</span> via
          Postman to create an initial admin user (e.g. <code>admin</code> /
          <code>1234</code>).
        </p>
      </div>
    </div>
  )
}
