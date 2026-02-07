import { Clock, User, Users as UsersIcon } from 'lucide-react'

const ClassCard = ({ classData }) => {
    const { name, time, instructor, capacity, enrolled, type } = classData
    const percentage = (enrolled / capacity) * 100
    const isFull = percentage >= 100

    return (
        <div style={styles.card}>
            <div style={styles.header}>
                <h4 style={styles.title}>{name}</h4>
                <span style={{
                    ...styles.badge,
                    background: isFull ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                    color: isFull ? '#EF4444' : '#10B981',
                    border: `1px solid ${isFull ? '#EF4444' : '#10B981'}`,
                }}>
                    {type}
                </span>
            </div>

            <div style={styles.info}>
                <div style={styles.infoItem}>
                    <Clock size={16} color="#94A3B8" />
                    <span>{time}</span>
                </div>
                <div style={styles.infoItem}>
                    <User size={16} color="#94A3B8" />
                    <span>{instructor}</span>
                </div>
                <div style={styles.infoItem}>
                    <UsersIcon size={16} color="#94A3B8" />
                    <span>{enrolled}/{capacity} members</span>
                </div>
            </div>

            <div style={styles.progressContainer}>
                <div style={styles.progressBar}>
                    <div style={{
                        ...styles.progressFill,
                        width: `${percentage}%`,
                        background: isFull ? 'linear-gradient(90deg, #EF4444, #DC2626)' : 'linear-gradient(90deg, #10B981, #14B8A6)',
                    }} />
                </div>
                <span style={styles.progressText}>{Math.round(percentage)}% Full</span>
            </div>
        </div>
    )
}

const styles = {
    card: {
        padding: '1.75rem',
        background: 'var(--glass-surface)',
        backdropFilter: 'blur(25px) saturate(200%)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1.5rem',
        transition: 'var(--ease-premium)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: 'var(--card-shadow)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1.25rem',
        zIndex: 1,
    },
    title: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.01em',
    },
    badge: {
        padding: '0.375rem 0.875rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    },
    info: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        marginBottom: '1.75rem',
    },
    infoItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontSize: '0.9rem',
        color: 'var(--text-dim)',
        fontWeight: '500',
    },
    progressContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    progressBar: {
        flex: 1,
        height: '10px',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.05)',
        borderRadius: '9999px',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: '9999px',
        transition: 'width 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
    },
    progressText: {
        fontSize: '0.875rem',
        fontWeight: '700',
        color: 'var(--text-muted)',
        minWidth: '60px',
    },
}



export default ClassCard
