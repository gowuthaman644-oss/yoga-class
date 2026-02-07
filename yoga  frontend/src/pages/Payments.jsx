import { useState, useEffect } from 'react'
import { Download, CreditCard } from 'lucide-react'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import { toast } from '../components/ToastContainer'
import { api } from '../services/api'

const Payments = () => {
    const [payments, setPayments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                setLoading(true)
                const data = await api.get('/payments')
                setPayments(data)
                setError(null)
            } catch (err) {
                console.error("Error fetching payments:", err)
                setError(err.message || "Could not load payments.")
            } finally {
                setLoading(false)
            }
        }
        fetchPayments()
    }, [])

    if (loading && payments.length === 0) return <div style={{ color: 'var(--text-main)', padding: '2rem', textAlign: 'center' }}>Loading Payments...</div>
    if (error && payments.length === 0) return <div style={{ color: '#EF4444', padding: '2rem', textAlign: 'center' }}>{error}</div>

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return { bg: 'rgba(16, 185, 129, 0.2)', color: '#10B981', border: '#10B981' }
            case 'Pending': return { bg: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B', border: '#F59E0B' }
            case 'Overdue': return { bg: 'rgba(239, 68, 68, 0.2)', color: '#EF4444', border: '#EF4444' }
            default: return { bg: 'rgba(59, 130, 246, 0.2)', color: '#3B82F6', border: '#3B82F6' }
        }
    }

    const handleExport = () => {
        const csvContent = [
            ['Member', 'Plan', 'Amount', 'Method', 'Date', 'Status'].join(','),
            ...payments.map(p => [
                p.member ? p.member.name : 'Unknown',
                p.plan,
                p.amount,
                p.method,
                p.paymentDate,
                p.status
            ].join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'payments.csv'
        a.click()
        toast.success('Payments exported successfully!')
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Payments</span></h1>
                    <p style={styles.subtitle}>Track payments and revenue</p>
                </div>
                <Button variant="outline" icon={Download} onClick={handleExport}>
                    Export CSV
                </Button>
            </div>

            <div style={styles.tableContainer} className="hologram-card">
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.tableHeader}>
                            <th style={styles.th}>Member</th>
                            <th style={styles.th}>Plan</th>
                            <th style={styles.th}>Amount</th>
                            <th style={styles.th}>Method</th>
                            <th style={styles.th}>Date</th>
                            <th style={styles.th}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.length > 0 ? (
                            payments.map(payment => {
                                const statusStyle = getStatusColor(payment.status)
                                return (
                                    <tr key={payment.id} style={styles.tableRow}>
                                        <td style={styles.td}>{payment.member ? payment.member.name : 'Unknown'}</td>
                                        <td style={styles.td}>{payment.plan || 'N/A'}</td>
                                        <td style={styles.td}>₹{payment.amount?.toLocaleString() || '0'}</td>
                                        <td style={styles.td}>{payment.method || 'N/A'}</td>
                                        <td style={styles.td}>{payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString('en-GB') : 'N/A'}</td>
                                        <td style={styles.td}>
                                            <span style={{
                                                ...styles.badge,
                                                background: statusStyle.bg,
                                                color: statusStyle.color,
                                                border: `1px solid ${statusStyle.border}`,
                                            }}>
                                                {payment.status}
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ padding: '2rem' }}>
                                    <EmptyState
                                        icon={CreditCard}
                                        title="No Transactions Yet"
                                        message="Your treasury is currently empty. Once members start subscribing, all financial records will appear here."
                                    />
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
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
    tableContainer: { padding: '0 !important', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'separate', borderSpacing: '0' },
    tableHeader: { background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)' },
    th: {
        padding: '1.25rem 1.75rem',
        textAlign: 'left',
        fontSize: '0.8125rem',
        fontWeight: '700',
        color: 'var(--text-dim)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '1px solid var(--glass-border)',
    },
    tableRow: { transition: 'var(--ease-premium)' },
    td: {
        padding: '1.25rem 1.75rem',
        color: 'var(--text-dim)',
        fontSize: '0.95rem',
        fontWeight: '500',
        borderBottom: '1px solid var(--glass-border)',
    },
    badge: {
        padding: '0.375rem 0.875rem',
        borderRadius: '9999px',
        fontSize: '0.7rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        display: 'inline-block',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)',
    },
}

export default Payments
