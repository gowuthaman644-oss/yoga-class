import Button from './Button'

const EmptyState = ({ icon: Icon, title, message, actionText, onAction }) => {
    return (
        <div style={styles.container}>
            <div style={styles.iconWrapper}>
                <Icon size={48} color="var(--grad-nebula)" style={{ opacity: 0.5 }} />
            </div>
            <h3 style={styles.title}>{title}</h3>
            <p style={styles.message}>{message}</p>
            {actionText && onAction && (
                <div style={styles.action}>
                    <Button variant="primary" onClick={onAction}>
                        {actionText}
                    </Button>
                </div>
            )}
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center',
        background: 'rgba(var(--text-main-rgb, 255, 255, 255), 0.02)',
        borderRadius: 'var(--radius-xl)',
        border: '2px dashed var(--glass-border)',
        margin: '2rem 0',
    },
    iconWrapper: {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        background: 'rgba(var(--text-main-rgb, 255, 255, 255), 0.03)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
    },
    title: {
        fontSize: '1.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.75rem',
        fontFamily: "'Outfit', sans-serif",
    },
    message: {
        fontSize: '1rem',
        color: 'var(--text-dim)',
        maxWidth: '400px',
        lineHeight: '1.6',
        marginBottom: '2rem',
    },
    action: {
        marginTop: '0.5rem',
    }
}

export default EmptyState
