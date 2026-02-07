const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    onClick,
    disabled = false,
    fullWidth = false,
    type = 'button'
}) => {
    const variants = {
        primary: {
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            color: '#FFFFFF',
            border: 'none',
        },
        secondary: {
            background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
            color: '#FFFFFF',
            border: 'none',
        },
        outline: {
            background: 'transparent',
            color: '#8B5CF6',
            border: '2px solid #8B5CF6',
        },
        danger: {
            background: 'linear-gradient(135deg, #EF4444, #DC2626)',
            color: '#FFFFFF',
            border: 'none',
        },
        ghost: {
            background: 'rgba(139, 92, 246, 0.1)',
            color: '#8B5CF6',
            border: 'none',
        },
    }

    const sizes = {
        sm: {
            padding: '0.5rem 1rem',
            fontSize: '0.875rem',
        },
        md: {
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
        },
        lg: {
            padding: '1rem 2rem',
            fontSize: '1.125rem',
        },
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            style={{
                ...styles.button,
                ...variants[variant],
                ...sizes[size],
                width: fullWidth ? '100%' : 'auto',
                opacity: disabled ? 0.5 : 1,
                cursor: disabled ? 'not-allowed' : 'pointer',
            }}
        >
            {Icon && <Icon size={20} />}
            <span>{children}</span>
        </button>
    )
}

const styles = {
    button: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.625rem',
        borderRadius: '0.875rem',
        fontWeight: '700',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: 'inherit',
        letterSpacing: '0.025em',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
    },
}

/* Added hover effects via CSS in JS is limited, but we can use scale */
/* I will update the component to handle hover state if needed, but for now I'll use the transitions already defined in index.css */


export default Button
