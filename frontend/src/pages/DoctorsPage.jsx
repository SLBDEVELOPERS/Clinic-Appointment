import { useEffect, useState } from 'react'
import { doctorApi } from '../api/doctorApi'

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([])
  const [form, setForm] = useState({
    fullName: '',
    specialization: '',
    phone: '',
    email: ''
  })

  const loadDoctors = () => {
    doctorApi.getAll().then((res) => setDoctors(res.data))
  }

  useEffect(() => {
    loadDoctors()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    doctorApi.create(form).then(() => {
      setForm({
        fullName: '',
        specialization: '',
        phone: '',
        email: ''
      })
      loadDoctors()
    })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Doctors</h2>
      <p className="text-xs text-clinic-muted mb-4">
        Maintain the list of doctors working at the clinic.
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
            <label className="label-text">Specialization</label>
            <input
              name="specialization"
              className="input-field w-full mt-1"
              value={form.specialization}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">Phone</label>
            <input
              name="phone"
              className="input-field w-full mt-1"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">Email</label>
            <input
              name="email"
              className="input-field w-full mt-1"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">
          Add Doctor
        </button>
      </form>

      <div className="text-xs font-semibold text-slate-700 mb-2 mt-4">Doctors</div>
      {doctors.map((d) => (
        <div key={d.id} className="card text-sm">
          <div className="font-semibold text-slate-800">
            {d.fullName} <span className="text-xs text-slate-500">(ID: {d.id})</span>
          </div>
          <div className="text-xs text-slate-600">{d.specialization}</div>
          <div className="text-xs text-slate-600">
            {d.phone} | {d.email}
          </div>
        </div>
      ))}
      {doctors.length === 0 && (
        <div className="text-xs text-slate-500">
          No doctors yet. Add your first doctor above.
        </div>
      )}
    </div>
  )
}
