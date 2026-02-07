import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, User, Mail, Phone, Lock, Eye, EyeOff, Clover } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'

const UserAuth = () => {
    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(true)
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            // Simulated user auth - replace with actual API call
            // const endpoint = isLogin ? '/api/auth/login' : '/api/users/register'
            // const res = await fetch(`http://localhost:8080${endpoint}`, { ... })

            localStorage.setItem('nebula-token', 'mock-user-token')
            localStorage.setItem('nebula-user', JSON.stringify({
                name: formData.name || 'Yoga Student',
                email: formData.email,
                role: 'USER'
            }))

            if (isLogin) {
                toast.success('Namaste! Welcome back.')
                navigate('/app/user-dashboard')
            } else {
                toast.success('Account created successfully! Choose your plan.')
                navigate('/subscription-plans')
            }
        } catch (err) {
            toast.error(err.message || 'Authentication failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.bgGradients}>
                <div style={styles.gradient1} />
                <div style={styles.gradient2} />
                <div style={styles.gradient3} />
            </div>

            <div style={styles.authCard} className="glass-card">
                <div style={styles.header}>
                    <div style={styles.logoContainer}>
                        <Clover size={32} color="#8B5CF6" />
                    </div>
                    <h2 style={styles.logo} className="gradient-text">Serene Yoga</h2>
                    <p style={styles.subtitle}>Find your inner balance</p>
                </div>

                <div style={styles.tabs}>
                    <button
                        style={{ ...styles.tab, ...(isLogin ? styles.activeTab : {}) }}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>
                    <button
                        style={{ ...styles.tab, ...(!isLogin ? styles.activeTab : {}) }}
                        onClick={() => setIsLogin(false)}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    {!isLogin && (
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Full Name</label>
                            <div style={styles.inputWrapper}>
                                <User size={18} color="var(--text-muted)" style={styles.inputIcon} />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    style={styles.input}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={styles.inputWrapper}>
                            <Mail size={18} color="var(--text-muted)" style={styles.inputIcon} />
                            <input
                                type="email"
                                placeholder="john@example.com"
                                style={styles.input}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Phone Number</label>
                            <div style={styles.inputWrapper}>
                                <Phone size={18} color="var(--text-muted)" style={styles.inputIcon} />
                                <input
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    style={styles.input}
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <Lock size={18} color="var(--text-muted)" style={styles.inputIcon} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                style={styles.input}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeBtn}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <Button type="submit" variant="primary" fullWidth icon={LogIn} loading={loading}>
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </Button>
                </form>

                <p style={styles.footer}>
                    {isLogin ? "New to Serene Yoga?" : "Already have an account?"}
                    {' '}
                    <span
                        style={styles.link}
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Register now' : 'Login instead'}
                    </span>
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
    bgGradients: {
        position: 'absolute',
        inset: 0,
        zIndex: 0,
    },
    gradient1: {
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent 70%)',
        filter: 'blur(80px)',
    },
    gradient2: {
        position: 'absolute',
        bottom: '-10%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12), transparent 70%)',
        filter: 'blur(80px)',
    },
    gradient3: {
        position: 'absolute',
        top: '30%',
        left: '20%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08), transparent 70%)',
        filter: 'blur(100px)',
    },
    authCard: {
        width: '100%',
        maxWidth: '480px',
        padding: '3rem !important',
        position: 'relative',
        zIndex: 10,
    },
    header: {
        textAlign: 'center',
        marginBottom: '2.5rem',
    },
    logoContainer: {
        width: '56px',
        height: '56px',
        background: 'rgba(139, 92, 246, 0.1)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.25rem',
        border: '1px solid rgba(139, 92, 246, 0.2)',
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
        fontWeight: '500',
    },
    tabs: {
        display: 'flex',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '12px',
        padding: '4px',
        marginBottom: '2.5rem',
        border: '1px solid var(--glass-border)',
    },
    tab: {
        flex: 1,
        padding: '0.75rem',
        border: 'none',
        background: 'transparent',
        color: 'var(--text-dim)',
        fontSize: '0.875rem',
        fontWeight: '600',
        cursor: 'pointer',
        borderRadius: '10px',
        transition: 'var(--ease-premium)',
    },
    activeTab: {
        background: 'var(--glass-surface)',
        color: 'var(--text-main)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontSize: '0.8125rem',
        fontWeight: '700',
        color: 'var(--text-dim)',
        marginLeft: '4px',
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '1.25rem',
    },
    input: {
        width: '100%',
        padding: '0.875rem 1.25rem 0.875rem 3.25rem',
        fontSize: '0.9375rem',
    },
    eyeBtn: {
        position: 'absolute',
        right: '1.25rem',
        background: 'none',
        border: 'none',
        color: 'var(--text-muted)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '0',
    },
    footer: {
        marginTop: '2.5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: 'var(--text-dim)',
        fontWeight: '500',
    },
    link: {
        color: '#8B5CF6',
        fontWeight: '700',
        cursor: 'pointer',
        '&:hover': {
            textDecoration: 'underline',
        }
    },
}

export default UserAuth
