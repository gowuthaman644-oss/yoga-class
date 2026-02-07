import { useState, useEffect } from 'react'
import { Users, UserCheck, ClipboardCheck, DollarSign, RefreshCw } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import StatCard from '../components/StatCard'
import Button from '../components/Button'
import Announcements from '../components/Announcements'
import ActivityFeed from '../components/ActivityFeed'
import { api } from '../services/api'
import { weeklyAttendanceData, monthlyRevenueData } from '../data/mockData'

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalMembers: 0,
        activeMembers: 0,
        todayAttendance: 0,
        monthlyRevenue: 0
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [lastUpdated, setLastUpdated] = useState(new Date())

    const fetchData = async () => {
        try {
            setLoading(true)

            // Using central api service
            const membersData = await api.get('/members')
            const active = membersData.filter(m => m.status === 'Active').length

            const revenueData = await api.get('/payments/revenue/last-month')

            setStats({
                totalMembers: membersData.length,
                activeMembers: active,
                todayAttendance: Math.floor(active * 0.4), // Simulated
                monthlyRevenue: revenueData
            })
            setLastUpdated(new Date())
            setError(null)
        } catch (err) {
            console.error("Dashboard fetch error:", err)
            setError(err.message || "Backend connection failed.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
        const interval = setInterval(fetchData, 60000)
        return () => clearInterval(interval)
    }, [])

    if (loading && stats.totalMembers === 0) return <div style={{ color: 'var(--text-main)', padding: '2rem', textAlign: 'center' }}>Loading Dashboard...</div>
    if (error && stats.totalMembers === 0) return <div style={{ color: '#EF4444', padding: '2rem', textAlign: 'center' }}>{error}</div>

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Dashboard</span></h1>
                    <p style={styles.subtitle}>Welcome back! Here's your yoga center overview</p>
                </div>
                <Button variant="outline" icon={RefreshCw} onClick={fetchData} loading={loading}>
                    Refresh Data
                </Button>
            </div>

            <Announcements />

            <div style={styles.statsGrid}>
                <StatCard
                    icon={Users}
                    title="Total Members"
                    value={stats.totalMembers}
                    gradient="primary"
                />
                <StatCard
                    icon={UserCheck}
                    title="Active Members"
                    value={stats.activeMembers}
                    gradient="secondary"
                    trend={{ positive: true, value: '+7.2%' }}
                />
                <StatCard
                    icon={ClipboardCheck}
                    title="Today's Attendance"
                    value={Math.floor(stats.activeMembers * 0.4)}
                    gradient="accent"
                />
                <StatCard
                    icon={DollarSign}
                    title="Last Month Revenue"
                    value={`₹${(stats.monthlyRevenue / 1000).toFixed(1)}K`}
                    gradient="warning"
                    trend={{ positive: true, value: '+12.5%' }}
                />
            </div>

            <div style={styles.chartsGrid}>
                <div style={styles.chartCard} className="hologram-card">
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}>📈 Weekly Attendance</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={weeklyAttendanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" />
                            <XAxis
                                dataKey="day"
                                stroke="var(--text-dim)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <YAxis
                                stroke="var(--text-dim)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--glass-surface)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '12px',
                                    color: 'var(--text-main)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            />
                            <Bar
                                dataKey="attendance"
                                fill="url(#colorAttendance)"
                                radius={[8, 8, 0, 0]}
                            />
                            <defs>
                                <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#7C3AED" />
                                    <stop offset="100%" stopColor="#DB2777" />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div style={styles.chartCard} className="hologram-card">
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}>💰 Monthly Revenue</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyRevenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" />
                            <XAxis
                                dataKey="month"
                                stroke="var(--text-dim)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <YAxis
                                stroke="var(--text-dim)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--glass-surface)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '12px',
                                    color: 'var(--text-main)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#3B82F6"
                                strokeWidth={4}
                                dot={{ fill: '#3B82F6', r: 6, strokeWidth: 2, stroke: '#FFFFFF' }}
                                activeDot={{ r: 8, strokeWidth: 0 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div style={styles.activityGrid}>
                <ActivityFeed />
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
        letterSpacing: '-0.02em',
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)', fontWeight: '500' },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    chartsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    chartCard: { padding: '2rem !important' },
    chartHeader: { marginBottom: '2rem' },
    chartTitle: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
    },
    activityGrid: {
        marginTop: '1.5rem',
    },
}

export default Dashboard
