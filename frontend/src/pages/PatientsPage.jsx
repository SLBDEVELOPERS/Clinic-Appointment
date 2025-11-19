import { useEffect, useState } from 'react'
import { patientApi } from '../api/patientApi'

export default function PatientsPage() {
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    address: '',
    nic: ''
  })

  const loadPatients = () => {
    patientApi.getAll().then((res) => setPatients(res.data))
  }

  useEffect(() => {
    loadPatients()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    patientApi.create(form).then(() => {
      setForm({
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phone: '',
        address: '',
        nic: ''
      })
      loadPatients()
    })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Patients</h2>
      <p className="text-xs text-clinic-muted mb-4">
        Register and manage patients in your clinic.
      </p>

      <form onSubmit={handleSubmit} className="card space-y-3">
        <div className="grid md:grid-cols-3 gap-3">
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
            <label className="label-text">Date of Birth (yyyy-MM-dd)</label>
            <input
              name="dateOfBirth"
              className="input-field w-full mt-1"
              value={form.dateOfBirth}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">Gender</label>
            <input
              name="gender"
              className="input-field w-full mt-1"
              value={form.gender}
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
            <label className="label-text">Address</label>
            <input
              name="address"
              className="input-field w-full mt-1"
              value={form.address}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">NIC</label>
            <input
              name="nic"
              className="input-field w-full mt-1"
              value={form.nic}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">
          Add Patient
        </button>
      </form>

      <div className="text-xs font-semibold text-slate-700 mb-2 mt-4">
        Registered Patients
      </div>
      {patients.map((p) => (
        <div key={p.id} className="card text-sm">
          <div className="font-semibold text-slate-800">
            {p.fullName} <span className="text-xs text-slate-500">(ID: {p.id})</span>
          </div>
          <div className="text-xs text-slate-600">
            {p.gender} | {p.dateOfBirth}
          </div>
          <div className="text-xs text-slate-600">
            {p.phone} | {p.address}
          </div>
          <div className="text-xs text-slate-500">NIC: {p.nic}</div>
        </div>
      ))}
      {patients.length === 0 && (
        <div className="text-xs text-slate-500">
          No patients yet. Add your first patient above.
        </div>
      )}
    </div>
  )
}
