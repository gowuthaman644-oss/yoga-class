import { Mail, Shield, User, Edit, Trash2, Calendar } from 'lucide-react'

const UserCard = ({ user, onEdit, onDelete }) => {
    const { username, email, role, createdAt } = user

    const roleColors = {
        ADMIN: { bg: 'rgba(139, 92, 246, 0.2)', color: '#8B5CF6', border: '#8B5CF6' },
        USER: { bg: 'rgba(56, 189, 248, 0.2)', color: '#38BDF8', border: '#38BDF8' },
    }

    return (
        <div style={styles.card} className="hologram-card">
            <div style={styles.header}>
                <div style={styles.avatarSection}>
                    <div style={styles.avatar}>
                        <span style={styles.avatarText}>{username?.charAt(0).toUpperCase() || '?'}</span>
                    </div>
                    <div>
                        <h4 style={styles.name}>{username || 'Unknown User'}</h4>
                        <div style={styles.badges}>
                            <span style={{
                                ...styles.badge,
                                background: roleColors[role]?.bg || 'rgba(148, 163, 184, 0.2)',
                                color: roleColors[role]?.color || '#94A3B8',
                                border: `1px solid ${roleColors[role]?.border || '#94A3B8'}`,
                            }}>
                                {role || 'USER'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={styles.info}>
                <div style={styles.infoItem}>
                    <Mail size={16} color="var(--text-muted)" />
                    <span>{email}</span>
                </div>
                <div style={styles.infoItem}>
                    <Calendar size={16} color="var(--text-muted)" />
                    <span>Created {createdAt ? new Date(createdAt).toLocaleDateString() : 'N/A'}</span>
                </div>
            </div>

            <div style={styles.actions}>
                <button onClick={() => onEdit(user)} style={styles.editBtn}>
                    <Edit size={16} />
                    Edit
                </button>
                <button onClick={() => onDelete(user)} style={styles.deleteBtn}>
                    <Trash2 size={16} />
                    Delete
                </button>
            </div>
        </div>
    )
}

const styles = {
    card: {
        padding: '1.75rem !important',
    },
    header: {
        marginBottom: '1.5rem',
    },
    avatarSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
    },
    avatar: {
        width: '56px',
        height: '56px',
        borderRadius: '1.25rem',
        background: 'var(--grad-nebula)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
    },
    avatarText: {
        fontSize: '1.5rem',
        fontWeight: '800',
        color: '#FFFFFF',
        fontFamily: "'Outfit', sans-serif",
    },
    name: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.375rem',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.01em',
    },
    badges: {
        display: 'flex',
        gap: '0.5rem',
    },
    badge: {
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.7rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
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
    actions: {
        display: 'flex',
        gap: '0.75rem',
    },
    editBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.75rem',
        background: 'rgba(59, 130, 246, 0.1)',
        border: '1px solid rgba(59, 130, 246, 0.5)',
        borderRadius: '0.75rem',
        color: '#3B82F6',
        fontSize: '0.875rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'var(--ease-premium)',
    },
    deleteBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.75rem',
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.5)',
        borderRadius: '0.75rem',
        color: '#EF4444',
        fontSize: '0.875rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'var(--ease-premium)',
    },
}

export default UserCard
