import { useEffect, useState } from 'react'
import { appointmentApi } from '../api/appointmentApi'
import { patientApi } from '../api/patientApi'
import { doctorApi } from '../api/doctorApi'
import LoadingSpinner from '../components/common/LoadingSpinner'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [pRes, dRes, aRes] = await Promise.all([
          patientApi.getAll(),
          doctorApi.getAll(),
          appointmentApi.getAll()
        ])
        setStats({
          patients: pRes.data.length,
          doctors: dRes.data.length,
          appointments: aRes.data.length
        })
      } catch {
        // ignore for now
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Clinic Dashboard</h2>
      <p className="text-xs text-clinic-muted mb-4">
        Overview of patients, doctors, and appointments.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="text-xs text-slate-500 mb-1">Registered Patients</div>
          <div className="text-2xl font-bold text-clinic-primary">
            {stats.patients}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="text-xs text-slate-500 mb-1">Active Doctors</div>
          <div className="text-2xl font-bold text-clinic-primary">
            {stats.doctors}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="text-xs text-slate-500 mb-1">Total Appointments</div>
          <div className="text-2xl font-bold text-clinic-primary">
            {stats.appointments}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">
          How to use this system
        </h3>
        <ol className="list-decimal ml-5 text-xs text-slate-600 space-y-1">
          <li>Create doctors and patients.</li>
          <li>Schedule appointments for patients with selected doctors.</li>
          <li>After visit, record diagnosis &amp; notes under Medical Records.</li>
        </ol>
      </div>
    </div>
  )
}
