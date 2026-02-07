import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Star, Zap, Crown, ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import { toast } from '../components/ToastContainer'

const SubscriptionPlans = () => {
    const navigate = useNavigate()
    const [selectedPlan, setSelectedPlan] = useState('Standard')

    const plans = [
        {
            name: 'Basic Plan',
            price: '999',
            period: 'month',
            icon: Zap,
            color: '#94A3B8',
            features: [
                '3 classes per week',
                'Basic meditation sessions',
                'Access to locker room',
                'Community support'
            ]
        },
        {
            name: 'Standard Plan',
            price: '1999',
            period: 'month',
            icon: Star,
            color: '#8B5CF6',
            recommended: true,
            features: [
                '5 classes per week',
                'Advanced sessions',
                'Personalized diet plan',
                'Weekend workshops',
                'Mobile app access'
            ]
        },
        {
            name: 'Premium Plan',
            price: '2999',
            period: 'month',
            icon: Crown,
            color: '#EC4899',
            features: [
                'Unlimited classes',
                'Personal trainer (2 hrs/mo)',
                'Yoga retreat discounts',
                'All premium workshops',
                'Spa access'
            ]
        }
    ]

    const handleSelectPlan = (planName) => {
        setSelectedPlan(planName)
        localStorage.setItem('nebula-selected-plan', planName)
        toast.success(`${planName} selected! Redirecting to your dashboard...`)
        setTimeout(() => {
            navigate('/app/user-dashboard')
        }, 1500)
    }

    return (
        <div style={styles.container}>
            <div style={styles.bgGlow} />

            <div style={styles.header}>
                <h1 style={styles.title}>Choose Your <span className="gradient-text">Yoga Journey</span></h1>
                <p style={styles.subtitle}>Select the plan that best fits your lifestyle and practice goals</p>
            </div>

            <div style={styles.plansGrid}>
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        style={{
                            ...styles.planCard,
                            ...(plan.recommended ? styles.recommendedCard : {}),
                            ...(selectedPlan === plan.name ? styles.selectedCard : {})
                        }}
                        className="hologram-card"
                        onClick={() => setSelectedPlan(plan.name)}
                    >
                        {plan.recommended && <div style={styles.badge}>Most Popular</div>}

                        <div style={styles.cardHeader}>
                            <div style={{ ...styles.iconWrapper, backgroundColor: `${plan.color}20` }}>
                                <plan.icon size={24} color={plan.color} />
                            </div>
                            <h3 style={styles.planName}>{plan.name}</h3>
                        </div>

                        <div style={styles.priceContainer}>
                            <span style={styles.currency}>₹</span>
                            <span style={styles.price}>{plan.price}</span>
                            <span style={styles.period}>/{plan.period}</span>
                        </div>

                        <ul style={styles.featuresList}>
                            {plan.features.map((feature, idx) => (
                                <li key={idx} style={styles.featureItem}>
                                    <Check size={16} color="#10B981" style={styles.checkIcon} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            variant={plan.recommended ? 'primary' : 'outline'}
                            fullWidth
                            onClick={(e) => {
                                e.stopPropagation()
                                handleSelectPlan(plan.name)
                            }}
                            icon={ArrowRight}
                            style={styles.selectBtn}
                        >
                            Select Plan
                        </Button>
                    </div>
                ))}
            </div>

            <div style={styles.footer}>
                <p>Not sure which plan is right for you? <span style={styles.link}>Book a free trial class</span></p>
            </div>
        </div>
    )
}

const styles = {
    container: {
        minHeight: '100vh',
        padding: '4rem 2rem',
        background: 'var(--bg-void)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    bgGlow: {
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08), transparent 70%)',
        filter: 'blur(120px)',
        zIndex: 0,
    },
    header: {
        textAlign: 'center',
        marginBottom: '4rem',
        position: 'relative',
        zIndex: 1,
    },
    title: {
        fontSize: '3rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '1rem',
        fontFamily: "'Outfit', sans-serif",
        letterSpacing: '-0.02em',
    },
    subtitle: {
        fontSize: '1.125rem',
        color: 'var(--text-dim)',
        maxWidth: '600px',
        margin: '0 auto',
        fontWeight: '500',
    },
    plansGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem',
        width: '100%',
        maxWidth: '1100px',
        position: 'relative',
        zIndex: 1,
    },
    planCard: {
        padding: '3rem 2rem !important',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        border: '1px solid rgba(255, 255, 255, 0.05) !important',
    },
    recommendedCard: {
        border: '2px solid rgba(139, 92, 246, 0.4) !important',
        transform: 'scale(1.05)',
        zIndex: 2,
    },
    selectedCard: {
        border: '2px solid #8B5CF6 !important',
        boxShadow: '0 0 30px rgba(139, 92, 246, 0.2) !important',
    },
    badge: {
        position: 'absolute',
        top: '1.25rem',
        right: '1.25rem',
        background: 'var(--grad-nebula)',
        color: '#FFFFFF',
        padding: '0.25rem 0.75rem',
        borderRadius: '20px',
        fontSize: '0.75rem',
        fontWeight: '700',
    },
    cardHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '2rem',
    },
    iconWrapper: {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    planName: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    priceContainer: {
        marginBottom: '2.5rem',
        display: 'flex',
        alignItems: 'baseline',
    },
    currency: {
        fontSize: '1.25rem',
        fontWeight: '600',
        color: 'var(--text-main)',
        marginRight: '2px',
    },
    price: {
        fontSize: '3rem',
        fontWeight: '800',
        color: 'var(--text-main)',
    },
    period: {
        fontSize: '1rem',
        color: 'var(--text-dim)',
        marginLeft: '4px',
    },
    featuresList: {
        listStyle: 'none',
        padding: '0',
        margin: '0 0 3rem 0',
        flex: 1,
    },
    featureItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1rem',
        fontSize: '0.9375rem',
        color: 'var(--text-dim)',
    },
    checkIcon: {
        flexShrink: 0,
    },
    selectBtn: {
        marginTop: 'auto',
    },
    footer: {
        marginTop: '4rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.875rem',
    },
    link: {
        color: '#8B5CF6',
        fontWeight: '700',
        cursor: 'pointer',
        textDecoration: 'underline',
    }
}

export default SubscriptionPlans
