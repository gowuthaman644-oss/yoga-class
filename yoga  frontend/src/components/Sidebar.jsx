import { NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    ClipboardCheck,
    Dumbbell,
    CreditCard,
    Calendar,
    FileText,
    Settings,
    LogOut,
    ShieldCheck
} from 'lucide-react'
import { toast } from './ToastContainer'

const Sidebar = () => {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('nebula-user') || '{}')
    const dashboardPath = user.role === 'ADMIN' ? '/app/admin-dashboard' : (user.role === 'USER' ? '/app/user-dashboard' : '/app/dashboard')

    const navItems = [
        { path: dashboardPath, icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/app/members', icon: Users, label: 'Members' },
        { path: '/app/attendance', icon: ClipboardCheck, label: 'Attendance' },
        { path: '/app/classes', icon: Dumbbell, label: 'Classes' },
        { path: '/app/payments', icon: CreditCard, label: 'Payments' },
        { path: '/app/schedule', icon: Calendar, label: 'Schedule' },
        { path: '/app/reports', icon: FileText, label: 'Reports' },
        { path: '/app/settings', icon: Settings, label: 'Settings' },
        { path: '/app/users', icon: ShieldCheck, label: 'Staff' },
    ]

    return (
        <aside style={styles.sidebar} aria-label="Main Navigation">
            <div style={styles.header}>
                <h2 style={styles.logo}>Celestial Zen</h2>
                <p style={styles.subtitle}>Management System</p>
            </div>

            <nav style={styles.nav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            ...styles.navLink,
                            ...(isActive ? styles.navLinkActive : {}),
                        })}
                        aria-label={item.label}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={styles.footer}>
                <button style={styles.logoutBtn} onClick={() => {
                    localStorage.removeItem('nebula-token')
                    localStorage.removeItem('nebula-user')
                    toast.success('Logged out successfully')
                    navigate('/login')
                }} aria-label="Logout">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
                <p style={styles.version}>Version 1.0.0</p>
            </div>
        </aside>
    )
}

const styles = {
    sidebar: {
        position: 'fixed',
        left: 0,
        top: 0,
        width: '280px',
        height: '100vh',
        background: 'var(--sidebar-bg)',
        backdropFilter: 'blur(30px) saturate(150%)',
        borderRight: '1px solid var(--glass-border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '2.5rem 0',
        zIndex: 100,
        boxShadow: 'var(--card-shadow)',
        transition: 'var(--ease-premium)',
    },
    header: {
        padding: '0 2.5rem',
        marginBottom: '3rem',
    },
    logo: {
        fontSize: '2rem',
        fontWeight: '800',
        marginBottom: '0.25rem',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.03em',
    },
    subtitle: {
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        fontWeight: '700',
    },
    nav: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '0 1rem',
        overflowY: 'auto',
        minHeight: 0, // Crucial for nested flex scrolling
    },
    navLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem 1.25rem',
        borderRadius: '1.25rem',
        color: 'var(--text-dim)',
        fontSize: '0.95rem',
        fontWeight: '600',
        transition: 'var(--ease-premium)',
        textDecoration: 'none',
        border: '1px solid transparent',
    },
    navLinkActive: {
        background: 'var(--grad-nebula)',
        color: '#FFFFFF',
        boxShadow: '0 10px 25px rgba(124, 58, 237, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    footer: {
        padding: '0 1.5rem',
        marginTop: 'auto',
        borderTop: '1px solid var(--glass-border)',
        paddingTop: '1.5rem',
    },
    logoutBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        width: '100%',
        padding: '1rem 1.25rem',
        background: 'transparent',
        border: 'none',
        borderRadius: '1.25rem',
        color: '#EF4444',
        fontSize: '0.95rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'var(--ease-premium)',
    },
    version: {
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        textAlign: 'center',
        marginTop: '1rem',
        fontWeight: '600',
        letterSpacing: '0.05em',
    },
}



export default Sidebar
