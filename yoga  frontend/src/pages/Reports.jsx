import { useState } from 'react'
import { Download, Calendar, Filter, TrendingUp, Users, DollarSign, Award } from 'lucide-react'
import {
    AreaChart, Area,
    BarChart, Bar,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import Button from '../components/Button'
import {
    registrationTrendData,
    revenueByClassData,
    attendanceByInstructorData
} from '../data/mockData'
import { toast } from '../components/ToastContainer'

const Reports = () => {
    const [dateRange, setDateRange] = useState('Last 30 Days')
    const [isExporting, setIsExporting] = useState(false)

    // Vibrant themed colors
    const COLORS = ['#8B5CF6', '#EC4899', '#06B6D4', '#F59E0B', '#10B981']

    const handleExport = () => {
        setIsExporting(true)
        setTimeout(() => {
            setIsExporting(false)
            toast.success("Report exported successfully!")
        }, 1500)
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Reports & Analytics</span></h1>
                    <p style={styles.subtitle}>Comprehensive insights into your yoga center's performance</p>
                </div>
                <div style={styles.headerActions}>
                    <div style={styles.filterGroup}>
                        <Calendar size={18} color="var(--text-muted)" />
                        <select
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                            style={styles.select}
                        >
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                            <option>Last 6 Months</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <Button
                        variant="primary"
                        icon={Download}
                        onClick={handleExport}
                        loading={isExporting}
                    >
                        Export PDF
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div style={styles.quickStats}>
                <div style={styles.miniStat} className="hologram-card">
                    <TrendingUp size={24} color="#8B5CF6" />
                    <div>
                        <p style={styles.miniLabel}>Growth Rate</p>
                        <h4 style={styles.miniValue}>+24%</h4>
                    </div>
                </div>
                <div style={styles.miniStat} className="hologram-card">
                    <Users size={24} color="#EC4899" />
                    <div>
                        <p style={styles.miniLabel}>Retention</p>
                        <h4 style={styles.miniValue}>92%</h4>
                    </div>
                </div>
                <div style={styles.miniStat} className="hologram-card">
                    <DollarSign size={24} color="#06B6D4" />
                    <div>
                        <p style={styles.miniLabel}>Avg Revenue</p>
                        <h4 style={styles.miniValue}>₹4.2K</h4>
                    </div>
                </div>
                <div style={styles.miniStat} className="hologram-card">
                    <Award size={24} color="#F59E0B" />
                    <div>
                        <p style={styles.miniLabel}>Popularity</p>
                        <h4 style={styles.miniValue}>Vinyasa</h4>
                    </div>
                </div>
            </div>

            <div style={styles.chartsWrapper}>
                {/* Main Trend Chart */}
                <div style={styles.fullWidthChart} className="hologram-card">
                    <h3 style={styles.chartTitle}>📈 Member Registration Trend</h3>
                    <div style={{ height: 350 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={registrationTrendData}>
                                <defs>
                                    <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    stroke="var(--text-dim)"
                                    style={{ fontSize: '12px', fontWeight: '600' }}
                                />
                                <YAxis
                                    stroke="var(--text-dim)"
                                    style={{ fontSize: '12px', fontWeight: '600' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--glass-surface)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '12px',
                                        backdropFilter: 'blur(10px)',
                                        color: 'var(--text-main)',
                                        boxShadow: 'var(--card-shadow)'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="members"
                                    stroke="#8B5CF6"
                                    fillOpacity={1}
                                    fill="url(#colorMembers)"
                                    strokeWidth={4}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={styles.twoColumnCharts}>
                    {/* Revenue by Class Type */}
                    <div style={styles.halfWidthChart} className="hologram-card">
                        <h3 style={styles.chartTitle}>💰 Revenue by Class Type</h3>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={revenueByClassData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {revenueByClassData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'var(--glass-surface)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '12px',
                                            backdropFilter: 'blur(10px)',
                                            color: 'var(--text-main)'
                                        }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Attendance by Instructor */}
                    <div style={styles.halfWidthChart} className="hologram-card">
                        <h3 style={styles.chartTitle}>🧘 Attendance by Instructor</h3>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={attendanceByInstructorData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" horizontal={false} />
                                    <XAxis type="number" stroke="var(--text-dim)" style={{ fontSize: '12px' }} />
                                    <YAxis dataKey="name" type="category" stroke="var(--text-dim)" style={{ fontSize: '12px' }} width={100} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'var(--glass-surface)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '12px',
                                            backdropFilter: 'blur(10px)',
                                            color: 'var(--text-main)'
                                        }}
                                    />
                                    <Bar dataKey="attendance" fill="#06B6D4" radius={[0, 6, 6, 0]} barSize={24} >
                                        {attendanceByInstructorData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: { padding: '0' },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2.5rem',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)', fontWeight: '500' },
    headerActions: { display: 'flex', gap: '1rem', alignItems: 'center' },
    filterGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        background: 'var(--glass-surface)',
        padding: '0.625rem 1.25rem',
        borderRadius: '1rem',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--card-shadow)',
    },
    select: {
        background: 'transparent',
        border: 'none',
        color: 'var(--text-main)',
        fontSize: '0.95rem',
        outline: 'none',
        cursor: 'pointer',
        fontWeight: '600',
    },
    quickStats: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    miniStat: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        padding: '1.5rem !important',
    },
    miniLabel: { fontSize: '0.8125rem', color: 'var(--text-dim)', marginBottom: '0.25rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' },
    miniValue: { fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', fontFamily: "'Outfit', sans-serif" },
    chartsWrapper: { display: 'flex', flexDirection: 'column', gap: '2rem' },
    fullWidthChart: {
        padding: '2rem !important',
    },
    twoColumnCharts: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.5rem',
    },
    halfWidthChart: {
        padding: '2rem !important',
    },
    chartTitle: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '2rem',
        fontFamily: "'Outfit', sans-serif",
    },
}

export default Reports
