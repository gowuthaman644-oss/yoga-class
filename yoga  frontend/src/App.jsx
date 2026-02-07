import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ToastContainer from './components/ToastContainer'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Attendance from './pages/Attendance'
import Classes from './pages/Classes'
import Payments from './pages/Payments'
import Schedule from './pages/Schedule'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Users from './pages/Users'
import { ThemeProvider } from './context/ThemeContext'
import CommandPalette from './components/CommandPalette'

function App() {
    return (
        <ThemeProvider>
            <ToastContainer />
            <CommandPalette />
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />

                {/* Protected Routes with Sidebar */}
                <Route path="/app/*" element={<AppLayout />} />
            </Routes>
        </ThemeProvider>
    )
}

function AppLayout() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{ flex: 1, padding: '2rem', marginLeft: '280px' }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/members" element={<Members />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/classes" element={<Classes />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/schedule" element={<Schedule />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/users" element={<Users />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
