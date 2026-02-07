import { useState, useEffect } from 'react'
import { CreditCard, Star, Zap, Crown, Check, AlertCircle, Info } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'

const UserDashboard = () => {
    const [user, setUser] = useState({
        name: 'Yoga Practitioner',
        email: 'student@yoga.com',
        currentPlan: 'Standard Plan',
        expiry: 'March 15, 2026',
        status: 'Active',
    })

    const plans = [
        {
            name: 'Basic Plan',
            price: '999',
            icon: Zap,
            color: '#94A3B8',
            features: ['3 classes per week', 'Basic meditation', 'Locker access']
        },
        {
            name: 'Standard Plan',
            price: '1999',
            icon: Star,
            color: '#8B5CF6',
            recommended: true,
            features: ['5 classes per week', 'Advanced sessions', 'Personal diet plan', 'Workshops']
        },
        {
            name: 'Premium Plan',
            price: '2999',
            icon: Crown,
            color: '#EC4899',
            features: ['Unlimited classes', 'Personal trainer', 'Retreat discounts', 'Spa access']
        }
    ]

    useEffect(() => {
        const storedUser = localStorage.getItem('nebula-user')
        const storedPlan = localStorage.getItem('nebula-selected-plan')
        if (storedUser) {
            const parsed = JSON.parse(storedUser)
            setUser(prev => ({
                ...prev,
                name: parsed.name,
                email: parsed.email,
                currentPlan: storedPlan || parsed.currentPlan || prev.currentPlan,
                status: parsed.status || prev.status
            }))
        } else {
            // Initialize local storage if empty to persist changes in this session
            localStorage.setItem('nebula-user', JSON.stringify(user))
        }
    }, [])

    const handleDownloadInvoice = () => {
        toast.info('Downloading your invoice...')
        // Simulate download
        const element = document.createElement("a");
        const file = new Blob(["Invoice #12345\nDate: " + new Date().toLocaleDateString() + "\nAmount: " + (plans.find(p => p.name === user.currentPlan)?.price || '0')], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "invoice.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);
    }

    const handleCancelSubscription = () => {
        if (window.confirm("Are you sure you want to cancel your subscription? You will lose access to premium features.")) {
            const updatedUser = { ...user, status: 'Cancelled' }
            setUser(updatedUser)

            // Update local storage
            const storedUser = JSON.parse(localStorage.getItem('nebula-user') || '{}')
            localStorage.setItem('nebula-user', JSON.stringify({ ...storedUser, status: 'Cancelled' }))

            toast.warning('Subscription cancelled. We are sorry to see you go.')
        }
    }

    const handleSelectPlan = (planName) => {
        if (user.currentPlan === planName) return;

        const confirmSwitch = window.confirm(`Are you sure you want to switch to the ${planName}?`);
        if (confirmSwitch) {
            setUser(prev => ({ ...prev, currentPlan: planName, status: 'Active' })) // Reactivate if cancelled

            localStorage.setItem('nebula-selected-plan', planName)

            // Also update the user object in local storage if it exists there
            const storedUser = JSON.parse(localStorage.getItem('nebula-user') || '{}')
            localStorage.setItem('nebula-user', JSON.stringify({ ...storedUser, currentPlan: planName, status: 'Active' }))

            toast.success(`Successfully switched to ${planName}!`)
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.welcomeText}>Welcome, <span className="gradient-text">{user.name}</span></h1>
                <p style={styles.emailText}>Manage your membership and explore plans</p>
            </div>

            {/* Current Subscription Section */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>My Subscription</h2>
                <div style={styles.subscriptionCard} className="hologram-card">
                    <div style={styles.statusRow}>
                        <div style={styles.planInfo}>
                            <h3 style={styles.currentPlanName}>{user.currentPlan}</h3>
                            <div style={styles.badge} className={user.status === 'Cancelled' ? 'status-cancelled' : ''}>
                                <div style={{ ...styles.statusDot, background: user.status === 'Cancelled' ? '#EF4444' : '#10B981', boxShadow: user.status === 'Cancelled' ? '0 0 8px #EF4444' : '0 0 8px #10B981' }} />
                                {user.status}
                            </div>
                        </div>
                        <div style={styles.expiryInfo}>
                            <span style={styles.label}>Renews on:</span>
                            <span style={styles.value}>{user.expiry}</span>
                        </div>
                    </div>

                    <div style={styles.detailsGrid}>
                        <div style={styles.detailItem}>
                            <CreditCard size={18} color="var(--text-muted)" />
                            <div>
                                <span style={styles.label}>Payment Method</span>
                                <span style={styles.value}>Visa ending in 4242</span>
                            </div>
                        </div>
                        <div style={styles.detailItem}>
                            <AlertCircle size={18} color="var(--text-muted)" />
                            <div>
                                <span style={styles.label}>Billing Cycle</span>
                                <span style={styles.value}>Monthly</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.cardFooter}>
                        <Button variant="outline" onClick={handleDownloadInvoice}>Download Invoice</Button>
                        {user.status !== 'Cancelled' && (
                            <Button
                                variant="outline"
                                style={{ borderColor: 'rgba(239, 68, 68, 0.3)', color: '#EF4444' }}
                                onClick={handleCancelSubscription}
                            >
                                Cancel Subscription
                            </Button>
                        )}
                        {user.status === 'Cancelled' && (
                            <Button
                                variant="primary"
                                onClick={() => handleSelectPlan(user.currentPlan)}
                            >
                                Reactivate Subscription
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Plans Comparison Section */}
            <div style={styles.section}>
                <div style={styles.sectionHeader}>
                    <h2 style={styles.sectionTitle}>Available Membership Plans</h2>
                    <div style={styles.infoBadge}>
                        <Info size={14} />
                        Upgrade anytime to get more benefits
                    </div>
                </div>

                <div style={styles.plansGrid}>
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            style={{
                                ...styles.miniPlanCard,
                                ...(user.currentPlan === plan.name ? styles.activePlanCard : {})
                            }}
                            className="glass-card"
                        >
                            {user.currentPlan === plan.name && <div style={styles.currentTag}>Current</div>}

                            <div style={styles.miniCardHeader}>
                                <div style={{ ...styles.iconBg, backgroundColor: `${plan.color}15` }}>
                                    <plan.icon size={20} color={plan.color} />
                                </div>
                                <div>
                                    <h4 style={styles.miniPlanTitle}>{plan.name}</h4>
                                    <div style={styles.miniPrice}>₹{plan.price}/mo</div>
                                </div>
                            </div>

                            <ul style={styles.miniFeatures}>
                                {plan.features.slice(0, 3).map((f, i) => (
                                    <li key={i} style={styles.featureItem}>
                                        <Check size={14} color="#10B981" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={user.currentPlan === plan.name ? 'outline' : 'primary'}
                                fullWidth
                                disabled={user.currentPlan === plan.name && user.status !== 'Cancelled'}
                                style={{ marginTop: 'auto' }}
                                onClick={() => handleSelectPlan(plan.name)}
                            >
                                {user.currentPlan === plan.name ? (user.status === 'Cancelled' ? 'Reactivate' : 'Current') : 'Select'}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: { padding: '0' },
    header: { marginBottom: '3rem' },
    welcomeText: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    emailText: { fontSize: '1.125rem', color: 'var(--text-dim)', fontWeight: '500' },
    section: { marginBottom: '3.5rem' },
    sectionTitle: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--text-main)',
        marginBottom: '1.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
    },
    infoBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.8125rem',
        color: 'var(--text-muted)',
        background: 'rgba(255, 255, 255, 0.03)',
        padding: '0.5rem 1rem',
        borderRadius: '20px',
        border: '1px solid var(--glass-border)',
    },
    subscriptionCard: {
        padding: '2.5rem !important',
    },
    statusRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '2.5rem',
        paddingBottom: '2rem',
        borderBottom: '1px solid var(--glass-border)',
    },
    planInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    currentPlanName: {
        fontSize: '2rem',
        fontWeight: '800',
        color: 'var(--text-main)',
    },
    badge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.35rem 0.85rem',
        background: 'rgba(16, 185, 129, 0.1)',
        color: '#10B981',
        borderRadius: '20px',
        fontSize: '0.8125rem',
        fontWeight: '700',
        width: 'fit-content',
    },
    statusDot: {
        width: '8px',
        height: '8px',
        background: '#10B981',
        borderRadius: '50%',
        boxShadow: '0 0 8px #10B981',
    },
    expiryInfo: {
        textAlign: 'right',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
    },
    detailsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '2rem',
        marginBottom: '2.5rem',
    },
    detailItem: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
    },
    label: {
        display: 'block',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        fontWeight: '600',
    },
    value: {
        display: 'block',
        fontSize: '1rem',
        color: 'var(--text-main)',
        fontWeight: '700',
    },
    cardFooter: {
        display: 'flex',
        gap: '1rem',
    },
    plansGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
    },
    miniPlanCard: {
        padding: '1.5rem !important',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
    },
    activePlanCard: {
        border: '2px solid #8B5CF6 !important',
        background: 'rgba(139, 92, 246, 0.05) !important',
    },
    currentTag: {
        position: 'absolute',
        top: '12px',
        right: '12px',
        fontSize: '0.625rem',
        fontWeight: '800',
        color: '#8B5CF6',
        textTransform: 'uppercase',
    },
    miniCardHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1.5rem',
    },
    iconBg: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    miniPlanTitle: {
        fontSize: '1.125rem',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    miniPrice: {
        fontSize: '0.875rem',
        color: 'var(--text-dim)',
        fontWeight: '600',
    },
    miniFeatures: {
        listStyle: 'none',
        padding: '0',
        marginBottom: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    featureItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.8125rem',
        color: 'var(--text-dim)',
    }
}

export default UserDashboard
