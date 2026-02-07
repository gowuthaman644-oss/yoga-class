import { Mail, Phone, Calendar, Edit, Trash2 } from 'lucide-react'

const MemberCard = ({ member, onEdit, onDelete }) => {
    const { name, email, phone, joinDate, status, membershipType, avatar } = member

    const statusColors = {
        Active: { bg: 'rgba(16, 185, 129, 0.2)', color: '#10B981', border: '#10B981' },
        Expired: { bg: 'rgba(239, 68, 68, 0.2)', color: '#EF4444', border: '#EF4444' },
        Premium: { bg: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B', border: '#F59E0B' },
    }

    return (
        <div style={styles.card}>
            <div style={styles.header}>
                <div style={styles.avatarSection}>
                    <div style={styles.avatar}>
                        {avatar ? (
                            <img src={avatar} alt={name || 'Member'} style={styles.avatarImg} />
                        ) : (
                            <span style={styles.avatarText}>{name?.charAt(0) || '?'}</span>
                        )}
                    </div>
                    <div>
                        <h4 style={styles.name}>{name || 'Unknown Member'}</h4>
                        <div style={styles.badges}>
                            <span style={{
                                ...styles.badge,
                                background: statusColors[status]?.bg || 'rgba(148, 163, 184, 0.2)',
                                color: statusColors[status]?.color || '#94A3B8',
                                border: `1px solid ${statusColors[status]?.border || '#94A3B8'}`,
                            }}>
                                {status || 'Unknown'}
                            </span>
                            <span style={{
                                ...styles.badge,
                                background: 'rgba(59, 130, 246, 0.2)',
                                color: '#3B82F6',
                                border: '1px solid #3B82F6',
                            }}>
                                {membershipType || 'Standard'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={styles.info}>
                <div style={styles.infoItem}>
                    <Mail size={16} color="#94A3B8" />
                    <span>{email}</span>
                </div>
                <div style={styles.infoItem}>
                    <Phone size={16} color="#94A3B8" />
                    <span>{phone}</span>
                </div>
                <div style={styles.infoItem}>
                    <Calendar size={16} color="#94A3B8" />
                    <span>Joined {joinDate}</span>
                </div>
            </div>

            <div style={styles.actions}>
                <button onClick={() => onEdit(member)} style={styles.editBtn}>
                    <Edit size={16} />
                    Edit
                </button>
                <button onClick={() => onDelete(member)} style={styles.deleteBtn}>
                    <Trash2 size={16} />
                    Delete
                </button>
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
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--card-shadow)',
    },
    header: {
        marginBottom: '1.75rem',
    },
    avatarSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
    },
    avatar: {
        width: '64px',
        height: '64px',
        borderRadius: '1.25rem',
        background: 'var(--grad-nebula)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
    },
    avatarImg: {
        width: '100%',
        height: '100%',
        borderRadius: '1.25rem',
        objectFit: 'cover',
    },
    avatarText: {
        fontSize: '1.75rem',
        fontWeight: '800',
        color: '#FFFFFF',
        fontFamily: "'Outfit', sans-serif",
    },
    name: {
        fontSize: '1.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.01em',
    },
    badges: {
        display: 'flex',
        gap: '0.625rem',
        flexWrap: 'wrap',
    },
    badge: {
        padding: '0.375rem 0.875rem',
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
        marginBottom: '2rem',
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
        gap: '1rem',
    },
    editBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.625rem',
        padding: '0.875rem',
        background: 'rgba(59, 130, 246, 0.1)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: '1rem',
        color: '#60A5FA',
        fontSize: '0.875rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
    },
    deleteBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.625rem',
        padding: '0.875rem',
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.3)',
        borderRadius: '1rem',
        color: '#F87171',
        fontSize: '0.875rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
    },
}


export default MemberCard
