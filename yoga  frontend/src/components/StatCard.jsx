const StatCard = ({ icon: Icon, title, value, trend, gradient = 'primary' }) => {
    const gradients = {
        primary: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        secondary: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
        accent: 'linear-gradient(135deg, #10B981, #14B8A6)',
        warning: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    }

    return (
        <div style={styles.card}>
            <div style={{ ...styles.iconWrapper, background: gradients[gradient] }}>
                <Icon size={24} color="#FFFFFF" />
            </div>
            <div style={styles.content}>
                <p style={styles.title}>{title}</p>
                <h3 style={styles.value}>{value}</h3>
                {trend && (
                    <p style={{ ...styles.trend, color: trend.positive ? '#10B981' : '#EF4444' }}>
                        {trend.positive ? '↑' : '↓'} {trend.value}
                    </p>
                )}
            </div>
        </div>
    )
}

const styles = {
    card: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '1.75rem',
        background: 'var(--glass-surface)',
        backdropFilter: 'blur(25px) saturate(200%)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1.5rem',
        transition: 'var(--ease-premium)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--card-shadow)',
    },
    iconWrapper: {
        width: '64px',
        height: '64px',
        borderRadius: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)',
    },
    content: {
        flex: 1,
        zIndex: 1,
    },
    title: {
        fontSize: '0.8125rem',
        color: 'var(--text-dim)',
        marginBottom: '0.375rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        fontWeight: '700',
    },
    value: {
        fontSize: '2rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.25rem',
        fontFamily: "'Outfit', sans-serif",
    },
    trend: {
        fontSize: '0.875rem',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
    },
}



export default StatCard
