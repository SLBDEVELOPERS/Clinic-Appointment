import { useEffect, useState } from 'react'
import { appointmentApi } from '../api/appointmentApi'
import { patientApi } from '../api/patientApi'
import { doctorApi } from '../api/doctorApi'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    appointmentDateTime: '',
    reason: ''
  })

  const loadAll = () => {
    appointmentApi.getAll().then((res) => setAppointments(res.data))
    patientApi.getAll().then((res) => setPatients(res.data))
    doctorApi.getAll().then((res) => setDoctors(res.data))
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { patientId, doctorId, appointmentDateTime, reason } = form
    appointmentApi
      .create(patientId, doctorId, {
        appointmentDateTime,
        status: 'SCHEDULED',
        reason
      })
      .then(() => {
        setForm({
          patientId: '',
          doctorId: '',
          appointmentDateTime: '',
          reason: ''
        })
        loadAll()
      })
  }

  const updateStatus = (id, status) => {
    appointmentApi.updateStatus(id, status).then(loadAll)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Appointments</h2>
      <p className="text-xs text-clinic-muted mb-4">
        Schedule and track appointments between patients and doctors.
      </p>

      <form onSubmit={handleSubmit} className="card space-y-3">
        <div className="grid md:grid-cols-4 gap-3">
          <div>
            <label className="label-text">Patient</label>
            <select
              name="patientId"
              className="select-field w-full mt-1"
              value={form.patientId}
              onChange={handleChange}
              required
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName} (ID: {p.id})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-text">Doctor</label>
            <select
              name="doctorId"
              className="select-field w-full mt-1"
              value={form.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} (ID: {d.id})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-text">Date &amp; Time</label>
            <input
              name="appointmentDateTime"
              className="input-field w-full mt-1"
              placeholder="2025-11-20T10:00"
              value={form.appointmentDateTime}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Reason</label>
            <input
              name="reason"
              className="input-field w-full mt-1"
              value={form.reason}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">
          Create Appointment
        </button>
      </form>

      <div className="text-xs font-semibold text-slate-700 mb-2 mt-4">
        Scheduled Appointments
      </div>
      {appointments.map((a) => (
        <div key={a.id} className="card text-sm">
          <div className="font-semibold text-slate-800 mb-1">
            Appointment #{a.id}
          </div>
          <div className="text-xs text-slate-600">
            Patient ID: {a.patient?.id} | Doctor ID: {a.doctor?.id}
          </div>
          <div className="text-xs text-slate-600">Time: {a.appointmentDateTime}</div>
          <div className="text-xs text-slate-600">Status: {a.status}</div>
          <div className="text-xs text-slate-600">Reason: {a.reason}</div>
          <div className="mt-2 space-x-1">
            <button
              type="button"
              className="btn-link"
              onClick={() => updateStatus(a.id, 'SCHEDULED')}
            >
              Mark Scheduled
            </button>
            <span className="text-slate-400">|</span>
            <button
              type="button"
              className="btn-link"
              onClick={() => updateStatus(a.id, 'COMPLETED')}
            >
              Mark Completed
            </button>
            <span className="text-slate-400">|</span>
            <button
              type="button"
              className="btn-link"
              onClick={() => updateStatus(a.id, 'CANCELLED')}
            >
              Cancel
            </button>
          </div>
        </div>
      ))}
      {appointments.length === 0 && (
        <div className="text-xs text-slate-500">
          No appointments yet. Create your first appointment above.
        </div>
      )}
    </div>
  )
}
