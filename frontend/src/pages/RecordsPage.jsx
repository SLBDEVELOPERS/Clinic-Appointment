import { useState } from 'react'
import { recordApi } from '../api/recordApi'

export default function RecordsPage() {
  const [patientIdSearch, setPatientIdSearch] = useState('')
  const [records, setRecords] = useState([])

  const [form, setForm] = useState({
    appointmentId: '',
    patientId: '',
    doctorId: '',
    visitDate: '',
    symptoms: '',
    diagnosis: '',
    notes: ''
  })

  const handleSearch = () => {
    if (!patientIdSearch) return
    recordApi.getByPatient(patientIdSearch).then((res) => setRecords(res.data))
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const record = {
      ...form,
      prescription: []
    }

    recordApi.create(record).then(() => {
      setForm({
        appointmentId: '',
        patientId: '',
        doctorId: '',
        visitDate: '',
        symptoms: '',
        diagnosis: '',
        notes: ''
      })
      if (patientIdSearch) {
        handleSearch()
      }
    })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Medical Records</h2>
      <p className="text-xs text-clinic-muted mb-4">
        Store diagnosis, symptoms, and notes for completed appointments.
      </p>

      <div className="card mb-4">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">
          Search Records by Patient ID
        </h3>
        <div className="flex flex-wrap gap-2 items-center">
          <input
            className="input-field w-40"
            placeholder="Patient ID"
            value={patientIdSearch}
            onChange={(e) => setPatientIdSearch(e.target.value)}
          />
          <button type="button" className="btn-primary" onClick={handleSearch}>
            Search
          </button>
        </div>
        {records.length > 0 && (
          <p className="text-[11px] text-clinic-muted mt-2">
            Showing {records.length} record(s) for patient ID {patientIdSearch}.
          </p>
        )}
        {records.map((r) => (
          <div key={r.id} className="card text-sm mt-2">
            <div className="font-semibold text-slate-800">
              Record ID: {r.id}{' '}
              <span className="text-xs text-slate-500">
                (Appointment ID: {r.appointmentId})
              </span>
            </div>
            <div className="text-xs text-slate-600">Visit Date: {r.visitDate}</div>
            <div className="text-xs text-slate-600">Symptoms: {r.symptoms}</div>
            <div className="text-xs text-slate-600">Diagnosis: {r.diagnosis}</div>
            <div className="text-xs text-slate-600">Notes: {r.notes}</div>
          </div>
        ))}
        {records.length === 0 && patientIdSearch && (
          <div className="text-xs text-slate-500 mt-2">
            No records found for this patient.
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="card space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">
          Add New Medical Record
        </h3>
        <div className="grid md:grid-cols-3 gap-3">
          <div>
            <label className="label-text">Appointment ID</label>
            <input
              name="appointmentId"
              className="input-field w-full mt-1"
              value={form.appointmentId}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Patient ID</label>
            <input
              name="patientId"
              className="input-field w-full mt-1"
              value={form.patientId}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Doctor ID</label>
            <input
              name="doctorId"
              className="input-field w-full mt-1"
              value={form.doctorId}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label-text">Visit Date</label>
            <input
              name="visitDate"
              className="input-field w-full mt-1"
              placeholder="2025-11-20"
              value={form.visitDate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">Symptoms</label>
            <input
              name="symptoms"
              className="input-field w-full mt-1"
              value={form.symptoms}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label-text">Diagnosis</label>
            <input
              name="diagnosis"
              className="input-field w-full mt-1"
              value={form.diagnosis}
              onChange={handleChange}
            />
          </div>
        </div>
        <div>
          <label className="label-text">Notes</label>
          <textarea
            name="notes"
            className="input-field w-full mt-1 min-h-[70px]"
            value={form.notes}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn-primary">
          Add Record
        </button>
      </form>
    </div>
  )
}
