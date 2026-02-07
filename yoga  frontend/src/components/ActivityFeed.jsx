import { Activity, Shield, LogIn, UserPlus, Trash2, Zap, Clock } from 'lucide-react';
import { useWebSocket } from '../hooks/useWebSocket';

const ActivityFeed = () => {
    const { messages, isConnected } = useWebSocket('http://localhost:8080/ws-activity', '/topic/activity');

    const getIcon = (action) => {
        switch (action) {
            case 'LOGIN_SUCCESS': return <LogIn size={16} color="#10B981" />;
            case 'LOGIN_FAILED': return <Shield size={16} color="#EF4444" />;
            case 'USER_CREATED': return <UserPlus size={16} color="#8B5CF6" />;
            case 'USER_DELETED': return <Trash2 size={16} color="#EC4899" />;
            default: return <Activity size={16} color="#64748B" />;
        }
    };

    const formatTime = (timestamp) => {
        if (!timestamp) return 'Just now';
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    return (
        <div style={styles.container} className="hologram-card">
            <div style={styles.header}>
                <div style={styles.titleGroup}>
                    <Activity size={20} color="var(--grad-nebula)" />
                    <h3 style={styles.title}>Live Activity Monitor</h3>
                </div>
                <div style={styles.statusGroup}>
                    <div style={{ ...styles.statusDot, background: isConnected ? '#10B981' : '#EF4444' }} />
                    <span style={styles.statusText}>{isConnected ? 'Live' : 'Offline'}</span>
                </div>
            </div>

            <div style={styles.feedList}>
                {messages.length === 0 ? (
                    <div style={styles.emptyState}>
                        <Zap size={32} color="var(--text-muted)" style={{ opacity: 0.3, marginBottom: '1rem' }} />
                        <p>Waiting for system events...</p>
                    </div>
                ) : (
                    messages.map((log, idx) => (
                        <div key={log.id || idx} style={styles.activityItem} className="fade-in">
                            <div style={styles.iconBox}>{getIcon(log.action)}</div>
                            <div style={styles.content}>
                                <div style={styles.mainRow}>
                                    <span style={styles.actionText}>{log.action.replace('_', ' ')}</span>
                                    <span style={styles.time}><Clock size={12} /> {formatTime(log.timestamp)}</span>
                                </div>
                                <p style={styles.details}>{log.details}</p>
                                <span style={styles.userBadge}>User: {log.username}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '1.5rem !important',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '500px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid var(--glass-border)',
    },
    titleGroup: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
    title: {
        fontSize: '1.125rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
    },
    statusGroup: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
    statusDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        boxShadow: '0 0 10px currentColor',
    },
    statusText: { fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase' },
    feedList: {
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        paddingRight: '0.5rem',
    },
    activityItem: {
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.02)',
        borderRadius: '1rem',
        border: '1px solid var(--glass-border)',
        transition: 'var(--ease-premium)',
    },
    iconBox: {
        width: '36px',
        height: '36px',
        borderRadius: '0.75rem',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    content: { flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' },
    mainRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    actionText: { fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-main)', textTransform: 'capitalize' },
    time: { fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '600' },
    details: { fontSize: '0.875rem', color: 'var(--text-dim)', fontWeight: '500' },
    userBadge: {
        fontSize: '0.75rem',
        fontWeight: '700',
        color: 'var(--grad-nebula)',
        marginTop: '0.25rem',
    },
    emptyState: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        fontWeight: '600',
    },
};

export default ActivityFeed;
