import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  if (!user) return null

  const navItem = (path, label, visible) =>
    visible && (
      <Link
        to={path}
        className={`px-3 py-1 rounded-full text-sm text-sky-50 hover:bg-white/20 transition ${
          isActive(path) ? 'bg-white/30 font-semibold' : ''
        }`}
      >
        {label}
      </Link>
    )

  return (
    <header className="bg-gradient-to-r from-clinic-primaryDark to-clinic-primary text-white shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center font-bold text-lg">
            C
          </div>
          <div>
            <div className="text-lg font-semibold leading-snug">ClinicCare</div>
            <div className="text-[11px] opacity-90">
              Healthcare Appointment & EMR System
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-2">

          {/* Everyone */}
          {navItem('/', 'Dashboard', true)}

          {/* Receptionist + Admin */}
          {navItem('/patients', 'Patients', user.role === 'ADMIN' || user.role === 'RECEPTIONIST')}

          {/* Admin only */}
          {navItem('/doctors', 'Doctors', user.role === 'ADMIN')}

          {/* Admin + Receptionist + Doctor */}
          {navItem('/appointments', 'Appointments', true)}

          {/* Admin + Doctor */}
          {navItem('/records', 'Records', user.role === 'ADMIN' || user.role === 'DOCTOR')}

          {/* Admin only */}
          {navItem('/users', 'Users', user.role === 'ADMIN')}

          {/* Logout */}
          <div className="ml-3 flex items-center gap-2">
            <span className="text-xs">
              {user.fullName} ({user.role})
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs border border-white/60 rounded-full px-3 py-1 hover:bg-white hover:text-clinic-primaryDark transition"
            >
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
