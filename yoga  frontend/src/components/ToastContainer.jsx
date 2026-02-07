import { useState, useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

let toastId = 0
const toastListeners = []

export const toast = {
    success: (message) => {
        const id = ++toastId
        toastListeners.forEach(listener => listener({ id, type: 'success', message }))
    },
    error: (message) => {
        const id = ++toastId
        toastListeners.forEach(listener => listener({ id, type: 'error', message }))
    },
    info: (message) => {
        const id = ++toastId
        toastListeners.forEach(listener => listener({ id, type: 'info', message }))
    },
    warning: (message) => {
        const id = ++toastId
        toastListeners.forEach(listener => listener({ id, type: 'warning', message }))
    },
}

const Toast = ({ toast, onClose }) => {
    const icons = {
        success: CheckCircle,
        error: AlertCircle,
        info: Info,
        warning: AlertTriangle,
    }

    const colors = {
        success: { bg: 'rgba(16, 185, 129, 0.2)', border: '#10B981', icon: '#10B981' },
        error: { bg: 'rgba(239, 68, 68, 0.2)', border: '#EF4444', icon: '#EF4444' },
        info: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3B82F6', icon: '#3B82F6' },
        warning: { bg: 'rgba(245, 158, 11, 0.2)', border: '#F59E0B', icon: '#F59E0B' },
    }

    const Icon = icons[toast.type]
    const color = colors[toast.type]

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(toast.id)
        }, 4000)
        return () => clearTimeout(timer)
    }, [toast.id, onClose])

    return (
        <div style={{
            ...styles.toast,
            background: color.bg,
            border: `1px solid ${color.border}`,
        }}>
            <Icon size={20} color={color.icon} />
            <span style={styles.message}>{toast.message}</span>
            <button onClick={() => onClose(toast.id)} style={styles.closeBtn}>
                <X size={18} color="#94A3B8" />
            </button>
        </div>
    )
}

const ToastContainer = () => {
    const [toasts, setToasts] = useState([])

    useEffect(() => {
        const listener = (toast) => {
            setToasts(prev => [...prev, toast])
        }
        toastListeners.push(listener)
        return () => {
            const index = toastListeners.indexOf(listener)
            if (index > -1) toastListeners.splice(index, 1)
        }
    }, [])

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }

    return (
        <div style={styles.container}>
            {toasts.map(t => (
                <Toast key={t.id} toast={t} onClose={removeToast} />
            ))}
        </div>
    )
}

const styles = {
    container: {
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    toast: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '1rem 1.25rem',
        borderRadius: '0.75rem',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
        minWidth: '300px',
        animation: 'slideInRight 0.3s ease-out',
    },
    message: {
        flex: 1,
        color: '#F8FAFC',
        fontSize: '0.95rem',
        fontWeight: '500',
    },
    closeBtn: {
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '0.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
}

export default ToastContainer
