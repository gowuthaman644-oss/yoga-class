import React, { useState } from 'react';
import { Bell, X, Info, Star, Zap } from 'lucide-react';

const Announcements = () => {
    const [isVisible, setIsVisible] = useState(true);
    const announcements = [
        { id: 1, type: 'info', text: 'New "Nebula Crystal" Light Theme is now available in Settings!', icon: Zap },
        { id: 2, type: 'star', text: 'Yoga Workshop scheduled for coming Sunday. Check schedule.', icon: Star },
    ];

    if (!isVisible) return null;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.titleWrapper}>
                    <Bell size={18} color="var(--text-main)" />
                    <h3 style={styles.headerTitle}>Live Announcements</h3>
                </div>
                <button onClick={() => setIsVisible(false)} style={styles.closeBtn}>
                    <X size={16} />
                </button>
            </div>

            <div style={styles.list}>
                {announcements.map((item) => (
                    <div key={item.id} style={styles.item}>
                        <div style={styles.itemIcon}>
                            <item.icon size={16} color="var(--text-dim)" />
                        </div>
                        <p style={styles.itemText}>{item.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        background: 'var(--glass-surface)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1.25rem',
        padding: '1.25rem',
        boxShadow: 'var(--card-shadow)',
        marginBottom: '2rem',
        animation: 'fadeInSlide 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem',
    },
    titleWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
    },
    headerTitle: {
        fontSize: '1rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
    },
    closeBtn: {
        background: 'transparent',
        border: 'none',
        color: 'var(--text-muted)',
        cursor: 'pointer',
        padding: '0.25rem',
        borderRadius: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'var(--ease-premium)',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    item: {
        display: 'flex',
        gap: '0.875rem',
        alignItems: 'center',
        padding: '0.75rem 1rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '0.75rem',
        border: '1px solid rgba(255, 255, 255, 0.05)',
    },
    itemIcon: {
        flexShrink: 0,
    },
    itemText: {
        fontSize: '0.875rem',
        color: 'var(--text-dim)',
        fontWeight: '600',
        lineHeight: '1.4',
    }
};

export default Announcements;
