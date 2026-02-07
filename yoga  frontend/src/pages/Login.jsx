import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, User, Lock, AlertCircle } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'

const Login = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    })

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            })

            if (!res.ok) {
                const errorText = await res.text()
                throw new Error(errorText || 'Authentication failed')
            }

            const data = await res.json()
            localStorage.setItem('nebula-token', data.token)
            localStorage.setItem('nebula-user', JSON.stringify({
                username: data.username,
                role: data.role
            }))

            toast.success(`Welcome back, ${data.username}!`)
            navigate('/app/dashboard')
        } catch (err) {
            toast.error(err.message || 'Invalid username or password')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.floatingCircle1} />
            <div style={styles.floatingCircle2} />

            <div style={styles.loginCard} className="hologram-card">
                <div style={styles.header}>
                    <h2 style={styles.logo} className="gradient-text">Celestial Zen</h2>
                    <p style={styles.subtitle}>Management System</p>
                </div>

                <h1 style={styles.title}>Welcome Back</h1>
                <p style={styles.description}>Sign in to manage your yoga center</p>

                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Username</label>
                        <div style={styles.inputWrapper}>
                            <User size={18} color="var(--text-muted)" style={styles.inputIcon} />
                            <input
                                type="text"
                                placeholder="Enter your username"
                                style={styles.input}
                                value={credentials.username}
                                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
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
                                placeholder="Enter your password"
                                style={styles.input}
                                value={credentials.password}
                                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <Button type="submit" variant="primary" fullWidth icon={LogIn} loading={loading}>
                        Sign In
                    </Button>
                </form>

                <div style={styles.hint}>
                    <AlertCircle size={14} />
                    <span>Default admin: <strong>admin / admin123</strong></span>
                </div>

                <p style={styles.footer}>
                    Don't have an account? <a href="/" style={styles.link}>Go to Home</a>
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
        background: 'var(--bg-void)',
        position: 'relative',
        overflow: 'hidden',
        padding: '2rem',
    },
    floatingCircle1: {
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent)',
        filter: 'blur(80px)',
    },
    floatingCircle2: {
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2), transparent)',
        filter: 'blur(100px)',
    },
    loginCard: {
        width: '100%',
        maxWidth: '450px',
        padding: '3rem !important',
        position: 'relative',
        zIndex: 10,
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem',
    },
    logo: {
        fontSize: '1.75rem',
        fontWeight: '800',
        marginBottom: '0.25rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: {
        fontSize: '0.875rem',
        color: 'var(--text-dim)',
    },
    title: {
        fontSize: '2.25rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        textAlign: 'center',
        letterSpacing: '-0.02em',
        fontFamily: "'Outfit', sans-serif",
    },
    description: {
        fontSize: '1rem',
        color: 'var(--text-dim)',
        textAlign: 'center',
        marginBottom: '2.5rem',
        fontWeight: '500',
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
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '0.75rem',
        color: 'var(--text-main)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'var(--ease-premium)',
    },
    hint: {
        marginTop: '1.5rem',
        padding: '0.75rem',
        background: 'rgba(124, 58, 237, 0.1)',
        border: '1px solid rgba(124, 58, 237, 0.2)',
        borderRadius: '0.75rem',
        fontSize: '0.8125rem',
        color: 'var(--text-dim)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        justifyContent: 'center',
    },
    footer: {
        marginTop: '2rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
        fontWeight: '500',
    },
    link: {
        color: 'var(--grad-nebula)',
        fontWeight: '700',
        textDecoration: 'none',
    },
}

export default Login
