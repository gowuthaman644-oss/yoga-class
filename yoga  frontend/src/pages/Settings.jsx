import { useState } from 'react'
import { User, Shield, Bell, Database, Save, RotateCcw, Moon, Sun } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'
import { useTheme } from '../context/ThemeContext'

const Settings = () => {
    const { isDarkMode, toggleTheme } = useTheme()

    const [profile, setProfile] = useState({
        username: 'admin',
        email: 'admin@yogacenter.com',
    })
    const [preferences, setPreferences] = useState({
        notifications: true,
        autoBackup: false,
    })

    const handleProfileUpdate = (e) => {
        e.preventDefault()
        toast.success("Profile updated successfully!")
    }

    const togglePreference = (key) => {
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }))
        toast.info(`${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')} updated`)
    }

    const handleDownloadBackup = () => {
        const backupData = {
            profile,
            preferences,
            timestamp: new Date().toISOString(),
            version: '1.0.0'
        }
        const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `celestial-zen-backup-${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
        toast.success("Backup generated and download started!")
    }

    const handleRestoreDefaults = () => {
        if (window.confirm("Are you sure you want to restore factory defaults? This will clear all your local preferences and saved dashboard states.")) {
            // Clear nebula-related local storage items
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith('nebula-')) {
                    localStorage.removeItem(key)
                }
            })
            toast.warning("Restoring factory defaults...")
            setTimeout(() => {
                window.location.reload()
            }, 1500)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Settings</h1>
                    <p style={styles.subtitle}>Manage your profile and system configuration</p>
                </div>
                <Button variant="primary" icon={Save} onClick={() => toast.success("All settings saved!")}>
                    Save All
                </Button>
            </div>

            <div style={styles.settingsGrid}>
                {/* Profile Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <User size={20} color="#8B5CF6" />
                        <h3 style={styles.sectionTitle}>Personal Profile</h3>
                    </div>
                    <form onSubmit={handleProfileUpdate} style={styles.form}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Username</label>
                            <input
                                type="text"
                                value={profile.username}
                                onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                                style={styles.input}
                            />
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                type="email"
                                value={profile.email}
                                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                style={styles.input}
                            />
                        </div>
                        <Button type="submit" variant="outline" size="sm">Update Profile</Button>
                    </form>
                </div>

                {/* Preferences Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <Shield size={20} color="#EC4899" />
                        <h3 style={styles.sectionTitle}>System Preferences</h3>
                    </div>
                    <div style={styles.preferenceList}>
                        <div style={styles.preferenceItem}>
                            <div style={styles.preferenceInfo}>
                                <div style={styles.preferenceIcon}>
                                    {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
                                </div>
                                <div>
                                    <p style={styles.preferenceLabel}>Dark Mode</p>
                                    <p style={styles.preferenceDesc}>Adjust the theme of the application</p>
                                </div>
                            </div>
                            <Toggle
                                active={isDarkMode}
                                onToggle={toggleTheme}
                            />
                        </div>

                        <div style={styles.preferenceItem}>
                            <div style={styles.preferenceInfo}>
                                <div style={styles.preferenceIcon}><Bell size={18} /></div>
                                <div>
                                    <p style={styles.preferenceLabel}>Email Notifications</p>
                                    <p style={styles.preferenceDesc}>Receive updates about member activity</p>
                                </div>
                            </div>
                            <Toggle
                                active={preferences.notifications}
                                onToggle={() => togglePreference('notifications')}
                            />
                        </div>

                        <div style={styles.preferenceItem}>
                            <div style={styles.preferenceInfo}>
                                <div style={styles.preferenceIcon}><Database size={18} /></div>
                                <div>
                                    <p style={styles.preferenceLabel}>Auto Backup</p>
                                    <p style={styles.preferenceDesc}>Daily backup of database records</p>
                                </div>
                            </div>
                            <Toggle
                                active={preferences.autoBackup}
                                onToggle={() => togglePreference('autoBackup')}
                            />
                        </div>
                    </div>
                </div>

                {/* Storage & Backup Section */}
                <div style={{ ...styles.section, gridColumn: 'span 2' }}>
                    <div style={styles.sectionHeader}>
                        <Database size={20} color="#06B6D4" />
                        <h3 style={styles.sectionTitle}>Storage & Backup</h3>
                    </div>
                    <div style={styles.storageCard}>
                        <div style={styles.storageInfo}>
                            <div>
                                <p style={styles.storageLabel}>Database Usage</p>
                                <h4 style={styles.storageValue}>12.4 MB / 100 MB</h4>
                            </div>
                            <p style={styles.storagePercent}>12%</p>
                        </div>
                        <div style={styles.progressBar}>
                            <div style={styles.progressFill} />
                        </div>
                        <div style={styles.storageActions}>
                            <Button variant="outline" icon={RotateCcw} onClick={handleRestoreDefaults}>Restore Factory Defaults</Button>
                            <Button variant="primary" icon={Database} onClick={handleDownloadBackup}>Download Full Backup</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const Toggle = ({ active, onToggle }) => (
    <div
        onClick={onToggle}
        style={{
            ...styles.toggle,
            backgroundColor: active ? '#8B5CF6' : 'rgba(255,255,255,0.1)'
        }}
    >
        <div style={{
            ...styles.toggleThumb,
            transform: active ? 'translateX(20px)' : 'translateX(0px)'
        }} />
    </div>
)

const styles = {
    container: { padding: '0' },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
    },
    title: {
        fontSize: '2.25rem',
        fontWeight: '800',
        color: '#F8FAFC',
        marginBottom: '0.5rem',
    },
    subtitle: { fontSize: '1rem', color: '#94A3B8' },
    settingsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.5rem',
    },
    section: {
        padding: '1.5rem',
        background: 'rgba(30, 41, 59, 0.6)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '1.25rem',
    },
    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        paddingBottom: '1rem',
    },
    sectionTitle: { fontSize: '1.25rem', fontWeight: '700', color: '#F8FAFC' },
    form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    label: { fontSize: '0.875rem', fontWeight: '600', color: '#CBD5E1' },
    input: {
        padding: '0.75rem 1rem',
        background: 'rgba(51, 65, 85, 0.5)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '0.5rem',
        color: '#F8FAFC',
        fontSize: '1rem',
        outline: 'none',
    },
    preferenceList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    preferenceItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        background: 'rgba(51, 65, 85, 0.3)',
        borderRadius: '0.75rem',
    },
    preferenceInfo: { display: 'flex', gap: '1rem', alignItems: 'center' },
    preferenceIcon: {
        width: '36px',
        height: '36px',
        borderRadius: '0.5rem',
        background: 'rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#94A3B8',
    },
    preferenceLabel: { fontSize: '0.95rem', fontWeight: '600', color: '#F8FAFC' },
    preferenceDesc: { fontSize: '0.8125rem', color: '#64748B' },
    toggle: {
        width: '44px',
        height: '24px',
        borderRadius: '12px',
        padding: '2px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    toggleThumb: {
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        backgroundColor: '#FFFFFF',
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    },
    storageCard: {
        background: 'rgba(51, 65, 85, 0.3)',
        padding: '1.5rem',
        borderRadius: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
    },
    storageInfo: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' },
    storageLabel: { fontSize: '0.875rem', color: '#94A3B8', marginBottom: '0.25rem' },
    storageValue: { fontSize: '1.125rem', fontWeight: '700', color: '#F8FAFC' },
    storagePercent: { fontSize: '1.25rem', fontWeight: '800', color: '#06B6D4' },
    progressBar: {
        height: '8px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    progressFill: {
        width: '12%',
        height: '100%',
        background: 'linear-gradient(90deg, #06B6D4, #8B5CF6)',
        borderRadius: '4px',
    },
    storageActions: { display: 'flex', gap: '1rem', marginTop: '0.5rem' },
}

export default Settings

