import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, User, Lock, ShieldCheck } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'

const AdminLogin = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    })

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: credentials.email, // Using the email input field as username for now
                    password: credentials.password
                })
            })

            const data = await response.json()

            if (response.ok) {
                localStorage.setItem('nebula-token', data.token)
                localStorage.setItem('nebula-user', JSON.stringify({
                    username: data.username,
                    role: data.role
                }))
                toast.success('Admin access granted. Welcome!')
                navigate('/app/admin-dashboard')
            } else {
                throw new Error(data.message || 'Invalid Admin Credentials')
            }
        } catch (err) {
            console.error(err)
            toast.error('Login failed: ' + (err.message || 'Server error'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.darkOverlay} />
            <div style={styles.glow} />

            <div style={styles.loginCard} className="hologram-card">
                <div style={styles.header}>
                    <div style={styles.iconContainer}>
                        <ShieldCheck size={32} color="#8B5CF6" />
                    </div>
                    <h2 style={styles.logo} className="gradient-text">Admin Portal</h2>
                    <p style={styles.subtitle}>Secure Management Access</p>
                </div>

                <h1 style={styles.title}>Admin Login</h1>

                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Username</label>
                        <div style={styles.inputWrapper}>
                            <User size={18} color="var(--text-muted)" style={styles.inputIcon} />
                            <input
                                type="text"
                                placeholder="admin"
                                style={styles.input}
                                value={credentials.email}
                                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <Lock size={18} color="var(--text-muted)" style={styles.inputIcon} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                style={styles.input}
                                value={credentials.password}
                                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <Button type="submit" variant="primary" fullWidth icon={LogIn} loading={loading}>
                        Access Dashboard
                    </Button>
                </form>

                <p style={styles.footer}>
                    Yoga Center Management System v1.0
                </p>
            </div>
        </div>
    )
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#020617', // Deep dark background
        position: 'relative',
        overflow: 'hidden',
        padding: '2rem',
    },
    darkOverlay: {
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, rgba(124, 58, 237, 0.05) 0%, transparent 70%)',
        zIndex: 1,
    },
    glow: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1), transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 0,
    },
    loginCard: {
        width: '100%',
        maxWidth: '420px',
        padding: '3.5rem !important',
        position: 'relative',
        zIndex: 10,
        background: 'rgba(15, 23, 42, 0.8) !important',
        border: '1px solid rgba(255, 255, 255, 0.05) !important',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2.5rem',
    },
    iconContainer: {
        width: '64px',
        height: '64px',
        background: 'rgba(139, 92, 246, 0.1)',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem',
        border: '1px solid rgba(139, 92, 246, 0.2)',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '800',
        marginBottom: '0.25rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: {
        fontSize: '0.8125rem',
        color: 'var(--text-dim)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        fontWeight: '600',
    },
    title: {
        fontSize: '2rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '2rem',
        textAlign: 'center',
        letterSpacing: '-0.02em',
        fontFamily: "'Outfit', sans-serif",
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.625rem',
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '700',
        color: 'var(--text-dim)',
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '1rem',
    },
    input: {
        width: '100%',
        padding: '0.875rem 1rem 0.875rem 3rem',
        background: 'rgba(255, 255, 255, 0.02) !important',
        border: '1px solid rgba(255, 255, 255, 0.1) !important',
        borderRadius: '12px',
        color: 'var(--text-main)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'var(--ease-premium)',
    },
    footer: {
        marginTop: '3rem',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        fontWeight: '500',
    },
}

export default AdminLogin
