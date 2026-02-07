import { useNavigate } from 'react-router-dom'
import { ArrowRight, Users, Building2, TrendingUp, Zap, Shield, Sparkles } from 'lucide-react'
import Button from '../components/Button'

const Landing = () => {
    const navigate = useNavigate()

    return (
        <div style={styles.container}>
            <div className="particle-overlay" />

            {/* Header */}
            <header style={styles.header}>
                <div style={styles.logoGroup}>
                    <div style={styles.logoIcon}><Sparkles size={20} color="#FFFFFF" /></div>
                    <h2 style={styles.logo}>Celestial Zen</h2>
                </div>
                <div style={styles.headerButtons}>
                    <Button variant="ghost" onClick={() => navigate('/login')}>
                        System Login
                    </Button>
                    <Button variant="primary" onClick={() => navigate('/app/dashboard')}>
                        Access Dashboard
                    </Button>
                </div>
            </header>

            {/* Hero Section */}
            <section style={styles.hero}>
                <div style={styles.heroContent} className="fade-in">
                    <div style={styles.heroBadge}>
                        <Zap size={14} color="var(--grad-nebula)" />
                        <span>Next-Gen Wellness Management</span>
                    </div>
                    <h1 style={styles.heroTitle}>
                        Elevate Your Studio to
                        <br />
                        <span className="gradient-text">Celestial Heights</span>
                    </h1>
                    <p style={styles.heroSubtitle}>
                        Experience the world's most beautiful yoga center management platform.
                        Precision tracking meets holographic aesthetics.
                    </p>
                    <div style={styles.heroButtons}>
                        <Button
                            variant="primary"
                            size="lg"
                            icon={ArrowRight}
                            onClick={() => navigate('/app/dashboard')}
                            style={styles.ctaButton}
                        >
                            Get Started Now
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => navigate('/login')}
                        >
                            View Live Demo
                        </Button>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div style={styles.nebulaOrb1} />
                <div style={styles.nebulaOrb2} />
            </section>

            {/* Stats Section */}
            <section style={styles.stats}>
                {statItems.map((item, idx) => (
                    <div key={idx} style={styles.statCard} className="hologram-card">
                        <div style={styles.statIconBox}>{item.icon}</div>
                        <h3 style={styles.statValue}>{item.value}</h3>
                        <p style={styles.statLabel}>{item.label}</p>
                    </div>
                ))}
            </section>

            {/* Features Glass Grid */}
            <section style={styles.features}>
                <div style={styles.featuresHeader}>
                    <h2 style={styles.featuresTitle}>Pixel-Perfect Precision</h2>
                    <p style={styles.featuresSubtitle}>Every tool you need, wrapped in a holographic interface.</p>
                </div>
                <div style={styles.featureGrid}>
                    {featureItems.map((feature, index) => (
                        <div key={index} style={styles.featureCard} className="hologram-card">
                            <div style={styles.featureIconBox}>{feature.icon}</div>
                            <h3 style={styles.featureTitle}>{feature.title}</h3>
                            <p style={styles.featureDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer Minimal */}
            <footer style={styles.footer}>
                <p style={styles.footerText}>© 2026 Celestial Zen. Where Technology Meets Tranquility.</p>
            </footer>
        </div>
    )
}

const statItems = [
    { icon: <Users size={24} color="#FFFFFF" />, value: '1,200+', label: 'Active Yogis' },
    { icon: <Building2 size={24} color="#FFFFFF" />, value: '85+', label: 'Elite Studios' },
    { icon: <TrendingUp size={24} color="#FFFFFF" />, value: '99.9%', label: 'Uptime Precision' },
]

const featureItems = [
    {
        icon: '💎',
        title: 'Crystal Analytics',
        description: 'Deep-dive reports with theme-aware visualizations and one-click exports.',
    },
    {
        icon: '🛰️',
        title: 'Real-Time Pulse',
        description: 'Live activity streams and instant notifications powered by WebSockets.',
    },
    {
        icon: '🛡️',
        title: 'Void Encryption',
        description: 'Enterprise-grade security with JWT authentication and BCrypt hashing.',
    },
    {
        icon: '🎨',
        title: 'Dual-Theme Flux',
        description: 'Switch seamlessly between Nebula Void and Nebula Crystal modes.',
    },
    {
        icon: '⌨️',
        title: 'Command Palette',
        description: 'Keyboard-first navigation with the Global Command Palette (Ctrl+K).',
    },
    {
        icon: '📱',
        title: 'Responsive Flow',
        description: 'A seamless experience across all devices, from desktop to mobile.',
    },
]

const styles = {
    container: {
        minHeight: '100vh',
        background: 'var(--bg-void)',
        position: 'relative',
        overflowX: 'hidden',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '2rem 4rem',
        position: 'relative',
        zIndex: 100,
    },
    logoGroup: { display: 'flex', alignItems: 'center', gap: '1rem' },
    logoIcon: {
        width: '40px',
        height: '40px',
        background: 'var(--grad-nebula)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.03em',
    },
    headerButtons: { display: 'flex', gap: '1.5rem' },
    hero: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '8rem 2rem 10rem',
        textAlign: 'center',
        position: 'relative',
    },
    heroContent: { position: 'relative', zIndex: 10 },
    heroBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.5rem 1.25rem',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.05)',
        borderRadius: '9999px',
        border: '1px solid var(--glass-border)',
        fontSize: '0.8125rem',
        fontWeight: '700',
        color: 'var(--text-dim)',
        marginBottom: '2rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    heroTitle: {
        fontSize: '5rem',
        fontWeight: '900',
        color: 'var(--text-main)',
        marginBottom: '2rem',
        lineHeight: '1.05',
        fontFamily: "'Outfit', sans-serif",
    },
    heroSubtitle: {
        fontSize: '1.25rem',
        color: 'var(--text-dim)',
        maxWidth: '800px',
        margin: '0 auto 3.5rem',
        lineHeight: '1.8',
        fontWeight: '500',
    },
    heroButtons: { display: 'flex', gap: '1.5rem', justifyContent: 'center' },
    ctaButton: { boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)' },
    nebulaOrb1: {
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1), transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 1,
    },
    nebulaOrb2: {
        position: 'absolute',
        bottom: '0',
        left: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(219, 39, 119, 0.1), transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 1,
    },
    stats: {
        maxWidth: '1100px',
        margin: '-5rem auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2.5rem',
        padding: '0 2rem',
        position: 'relative',
        zIndex: 20,
    },
    statCard: { textAlign: 'center', padding: '3rem !important' },
    statIconBox: {
        width: '56px',
        height: '56px',
        margin: '0 auto 1.5rem',
        background: 'var(--grad-nebula)',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
    },
    statValue: { fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.5rem' },
    statLabel: { fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' },
    features: {
        maxWidth: '1200px',
        margin: '10rem auto',
        padding: '0 2rem',
    },
    featuresHeader: { textAlign: 'center', marginBottom: '5rem' },
    featuresTitle: { fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '1.25rem' },
    featuresSubtitle: { fontSize: '1.25rem', color: 'var(--text-dim)', fontWeight: '500' },
    featureGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
    },
    featureCard: { padding: '2.5rem !important' },
    featureIconBox: { fontSize: '2.5rem', marginBottom: '1.5rem' },
    featureTitle: { fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '1rem' },
    featureDescription: { fontSize: '1rem', color: 'var(--text-dim)', lineHeight: '1.7', fontWeight: '500' },
    footer: {
        padding: '4rem 2rem',
        textAlign: 'center',
        borderTop: '1px solid var(--glass-border)',
        marginTop: '5rem',
    },
    footerText: { color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' },
}

export default Landing
