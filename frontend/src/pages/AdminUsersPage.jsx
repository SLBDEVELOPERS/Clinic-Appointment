import { useState } from 'react'
import { authApi } from '../api/authApi'
import { useAuth } from '../context/AuthContext'

export default function AdminUsersPage() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    role: 'RECEPTIONIST'
  })
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  if (!user || user.role !== 'ADMIN') {
    return (
      <div>
        <h2 className="text-xl font-semibold text-slate-800 mb-1">User Management</h2>
        <p className="text-xs text-red-600 mt-2">
          Access denied. Only users with the <strong>ADMIN</strong> role can create new
          staff accounts.
        </p>
      </div>
    )
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)
    setError(null)
    setLoading(true)
    try {
      await authApi.register(form)
      setMessage(
        `User "${form.username}" created successfully with role ${form.role}.`
      )
      setForm({
        username: '',
        email: '',
        password: '',
        fullName: '',
        role: 'RECEPTIONIST'
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to create user. Please check the values and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">User Management</h2>
      <p className="text-xs text-clinic-muted mb-4">
        As an admin, you can create staff accounts (Admin / Doctor / Receptionist).
      </p>

      <form onSubmit={handleSubmit} className="card space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <label className="label-text">Full Name</label>
            <input
              name="fullName"
              className="input-field w-full mt-1"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Username</label>
            <input
              name="username"
              className="input-field w-full mt-1"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Email</label>
            <input
              type="email"
              name="email"
              className="input-field w-full mt-1"
              value={form.email}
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
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Role</label>
            <select
              name="role"
              className="select-field w-full mt-1"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="ADMIN">ADMIN</option>
              <option value="DOCTOR">DOCTOR</option>
              <option value="RECEPTIONIST">RECEPTIONIST</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create User'}
        </button>
      </form>

      {message && (
        <div className="mt-3 text-xs text-green-700 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
          {message}
        </div>
      )}
      {error && (
        <div className="mt-3 text-xs text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="card mt-4">
        <h3 className="text-sm font-semibold text-slate-700 mb-1">Roles explanation</h3>
        <ul className="list-disc ml-5 text-xs text-slate-600 space-y-1">
          <li>
            <strong>ADMIN</strong> – system administrator, can create other users.
          </li>
          <li>
            <strong>DOCTOR</strong> – medical staff; used in appointments and records.
          </li>
          <li>
            <strong>RECEPTIONIST</strong> – front-desk staff for registration and
            scheduling.
          </li>
        </ul>
      </div>
    </div>
  )
}
