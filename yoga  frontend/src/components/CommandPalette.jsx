import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, Dumbbell, ClipboardCheck, CreditCard, FileText, Settings, ShieldCheck, X } from 'lucide-react';

const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const items = [
        { name: 'Dashboard', path: '/app/dashboard', icon: Search, shortcut: 'D' },
        { name: 'Members', path: '/app/members', icon: Users, shortcut: 'M' },
        { name: 'Attendance', path: '/app/attendance', icon: ClipboardCheck, shortcut: 'A' },
        { name: 'Classes', path: '/app/classes', icon: Dumbbell, shortcut: 'C' },
        { name: 'Payments', path: '/app/payments', icon: CreditCard, shortcut: 'P' },
        { name: 'Reports', path: '/app/reports', icon: FileText, shortcut: 'R' },
        { name: 'Settings', path: '/app/settings', icon: Settings, shortcut: 'S' },
        { name: 'Staff Management', path: '/app/users', icon: ShieldCheck, shortcut: 'U' },
    ];

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            setIsOpen(prev => !prev);
        }
        if (e.key === 'Escape') {
            setIsOpen(false);
        }
    }, []);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const handleNavigate = (path) => {
        navigate(path);
        setIsOpen(false);
        setSearch('');
    };

    if (!isOpen) return null;

    return (
        <div style={styles.overlay} onClick={() => setIsOpen(false)}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>
                <div style={styles.searchBar}>
                    <Search size={24} color="var(--text-dim)" />
                    <input
                        autoFocus
                        placeholder="Search for pages, members, or actions..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={styles.input}
                    />
                    <div style={styles.shortcutHint}>ESC to close</div>
                </div>

                <div style={styles.results}>
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.path}
                            onClick={() => handleNavigate(item.path)}
                            style={styles.resultItem}
                            className="command-item"
                        >
                            <div style={styles.itemLeft}>
                                <div style={styles.iconBox}>
                                    <item.icon size={20} />
                                </div>
                                <span style={styles.itemName}>{item.name}</span>
                            </div>
                            <div style={styles.itemRight}>
                                <span style={styles.shortcut}>{item.shortcut}</span>
                            </div>
                        </div>
                    ))}
                    {filteredItems.length === 0 && (
                        <div style={styles.noResults}>No matches found for "{search}"</div>
                    )}
                </div>
            </div>

            <style>{`
                .command-item {
                    transition: var(--ease-premium);
                }
                .command-item:hover {
                    background: var(--grad-nebula);
                    color: white !important;
                    transform: translateX(8px);
                }
                .command-item:hover span, .command-item:hover .shortcut {
                    color: white !important;
                }
            `}</style>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
    },
    modal: {
        width: '100%',
        maxHeight: '480px',
        maxWidth: '640px',
        background: 'var(--glass-surface)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1.75rem',
        boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
    },
    searchBar: {
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderBottom: '1px solid var(--glass-border)',
    },
    input: {
        flex: 1,
        background: 'transparent',
        border: 'none',
        color: 'var(--text-main)',
        fontSize: '1.25rem',
        fontWeight: '600',
        outline: 'none',
        padding: '0',
    },
    shortcutHint: {
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        background: 'rgba(255,255,255,0.05)',
        padding: '0.375rem 0.75rem',
        borderRadius: '0.5rem',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    results: {
        flex: 1,
        overflowY: 'auto',
        padding: '0.75rem',
    },
    resultItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 1.25rem',
        borderRadius: '1rem',
        cursor: 'pointer',
        color: 'var(--text-dim)',
    },
    itemLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    iconBox: {
        width: '40px',
        height: '40px',
        borderRadius: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.03)',
    },
    itemName: {
        fontSize: '1rem',
        fontWeight: '600',
    },
    shortcut: {
        fontSize: '0.8125rem',
        fontWeight: '800',
        color: 'var(--text-muted)',
        opacity: 0.6,
    },
    noResults: {
        padding: '2rem',
        textAlign: 'center',
        color: 'var(--text-dim)',
        fontSize: '0.95rem',
    }
};

export default CommandPalette;
