import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, UserCheck, ClipboardCheck, ArrowUpRight, TrendingUp, Calendar, Search } from 'lucide-react'
import StatCard from '../components/StatCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { api } from '../services/api'

const AdminDashboard = () => {
    const navigate = useNavigate()
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeSubscriptions: 0,
        todayAttendance: 0,
        growth: '+12%'
    })
    const [loading, setLoading] = useState(true)

    const attendanceData = [
        { name: 'Mon', count: 45 },
        { name: 'Tue', count: 52 },
        { name: 'Wed', count: 48 },
        { name: 'Thu', count: 61 },
        { name: 'Fri', count: 55 },
        { name: 'Sat', count: 70 },
        { name: 'Sun', count: 40 },
    ]

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Simulated fetch - replace with real API
                // const users = await api.get('/users/count')
                setStats({
                    totalUsers: 156,
                    activeSubscriptions: 124,
                    todayAttendance: 38,
                    growth: '+15.4%'
                })
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchStats()
    }, [])

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Admin <span className="gradient-text">Overview</span></h1>
                    <p style={styles.subtitle}>System performance and member activity</p>
                </div>
                <div style={styles.dateDisplay}>
                    <Calendar size={18} />
                    <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
            </div>

            <div style={styles.statsGrid}>
                <StatCard
                    icon={Users}
                    title="Total Registered Users"
                    value={stats.totalUsers}
                    gradient="primary"
                    trend={{ positive: true, value: stats.growth }}
                />
                <StatCard
                    icon={UserCheck}
                    title="Active Subscriptions"
                    value={stats.activeSubscriptions}
                    gradient="secondary"
                />
                <StatCard
                    icon={ClipboardCheck}
                    title="Today's Attendance"
                    value={stats.todayAttendance}
                    gradient="accent"
                />
            </div>

            <div style={styles.mainGrid}>
                <div style={styles.chartSection} className="hologram-card">
                    <div style={styles.sectionHeader}>
                        <h3 style={styles.sectionTitle}>Weekly Attendance Trends</h3>
                        <div style={styles.badge}>Live Data</div>
                    </div>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'var(--glass-surface)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '12px',
                                        fontSize: '12px'
                                    }}
                                />
                                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                    {attendanceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 5 ? '#8B5CF6' : 'rgba(139, 92, 246, 0.3)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={styles.manageSection} className="hologram-card">
                    <h3 style={styles.sectionTitle}>Quick Management</h3>
                    <div style={styles.quickLinks}>
                        <button style={styles.quickLink} onClick={() => navigate('/app/members')}>
                            <div style={styles.linkIcon}><Users size={20} /></div>
                            <div style={styles.linkText}>
                                <strong>Manage Users</strong>
                                <p>View and edit member details</p>
                            </div>
                            <ArrowUpRight size={18} color="var(--text-muted)" />
                        </button>
                        <button style={styles.quickLink} onClick={() => navigate('/app/payments')}>
                            <div style={{ ...styles.linkIcon, backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6' }}><TrendingUp size={20} /></div>
                            <div style={styles.linkText}>
                                <strong>Manage Plans</strong>
                                <p>Update subscription tiers</p>
                            </div>
                            <ArrowUpRight size={18} color="var(--text-muted)" />
                        </button>
                        <button style={styles.quickLink} onClick={() => navigate('/app/attendance')}>
                            <div style={{ ...styles.linkIcon, backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}><ClipboardCheck size={20} /></div>
                            <div style={styles.linkText}>
                                <strong>Attendance Records</strong>
                                <p>Daily check-in logs</p>
                            </div>
                            <ArrowUpRight size={18} color="var(--text-muted)" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: { padding: '0' },
    header: {
        marginBottom: '2.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)', fontWeight: '500' },
    dateDisplay: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--glass-surface)',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        fontSize: '0.875rem',
        color: 'var(--text-dim)',
        fontWeight: '600',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1.8fr 1fr',
        gap: '1.5rem',
    },
    chartSection: { padding: '2rem !important' },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
    },
    sectionTitle: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
    },
    badge: {
        fontSize: '0.75rem',
        fontWeight: '700',
        color: '#8B5CF6',
        padding: '0.25rem 0.75rem',
        background: 'rgba(139, 92, 246, 0.1)',
        borderRadius: '20px',
        border: '1px solid rgba(139, 92, 246, 0.2)',
    },
    manageSection: { padding: '2rem !important' },
    quickLinks: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginTop: '1.5rem',
    },
    quickLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'var(--ease-premium)',
        width: '100%',
        color: 'inherit',
    },
    linkIcon: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        color: '#8B5CF6',
        flexShrink: 0,
    },
    linkText: {
        flex: 1,
        '& strong': { display: 'block', fontSize: '0.9375rem', marginBottom: '2px' },
        '& p': { fontSize: '0.75rem', color: 'var(--text-muted)' },
    },
}

export default AdminDashboard
