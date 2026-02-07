const LoadingSpinner = ({ size = 'md' }) => {
    const sizes = {
        sm: '24px',
        md: '40px',
        lg: '60px',
    }

    return (
        <div style={styles.container}>
            <div style={{ ...styles.spinner, width: sizes[size], height: sizes[size] }} />
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
    },
    spinner: {
        border: '4px solid rgba(139, 92, 246, 0.2)',
        borderTop: '4px solid #8B5CF6',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    },
}

export default LoadingSpinner
