import { useState, useEffect } from 'react'
import { Plus, Clock, Users, Trash2, Calendar, CalendarX } from 'lucide-react'
import Button from '../components/Button'
import ClassCard from '../components/ClassCard'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import { toast } from '../components/ToastContainer'
import { api } from '../services/api'

const Classes = () => {
    const [classes, setClasses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [newClass, setNewClass] = useState({
        name: '',
        instructor: '',
        time: '',
        duration: '',
        capacity: '',
        day: 'Monday'
    })

    const fetchClasses = async () => {
        try {
            setLoading(true)
            const data = await api.get('/classes')
            setClasses(data)
            setError(null)
        } catch (err) {
            setError(err.message || "Failed to load classes")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchClasses()
    }, [])

    const handleAddClass = async (e) => {
        e.preventDefault()
        try {
            await api.post('/classes', newClass)
            toast.success(`${newClass.name} added successfully!`)
            setIsAddModalOpen(false)
            setNewClass({ name: '', instructor: '', time: '', duration: '', capacity: '', day: 'Monday' })
            fetchClasses()
        } catch (err) {
            toast.error("Failed to add class")
        }
    }

    const handleDeleteClass = async (id, name) => {
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await api.delete(`/classes/${id}`)
                toast.success(`${name} removed successfully`)
                fetchClasses()
            } catch (err) {
                toast.error("Failed to delete class")
            }
        }
    }

    if (loading && classes.length === 0) return <div style={{ color: 'var(--text-main)', padding: '2rem', textAlign: 'center' }}>Loading Classes...</div>
    if (error && classes.length === 0) return <div style={{ color: '#EF4444', padding: '2rem', textAlign: 'center' }}>{error}</div>

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Classes</span></h1>
                    <p style={styles.subtitle}>Schedule and manage yoga sessions</p>
                </div>
                <Button variant="primary" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
                    Add New Class
                </Button>
            </div>

            <div style={styles.grid}>
                {classes.length > 0 ? (
                    classes.map(classItem => (
                        <div key={classItem.id} style={styles.cardContainer}>
                            <ClassCard classData={classItem} />
                            <button
                                onClick={() => handleDeleteClass(classItem.id, classItem.name)}
                                style={styles.deleteBtn}
                                title="Delete Class"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1' }}>
                        <EmptyState
                            icon={CalendarX}
                            title="No Classes Scheduled"
                            message="It looks like the studio is quiet today. Start by scheduling your first Vinyasa or Hatha session!"
                            actionText="Schedule New Class"
                            onAction={() => setIsAddModalOpen(true)}
                        />
                    </div>
                )}
            </div>

            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Schedule New Class"
            >
                <form onSubmit={handleAddClass} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Class Name</label>
                        <input
                            type="text"
                            required
                            value={newClass.name}
                            onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                            style={styles.input}
                            placeholder="e.g. Vinyasa Flow"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Instructor</label>
                        <input
                            type="text"
                            required
                            value={newClass.instructor}
                            onChange={(e) => setNewClass({ ...newClass, instructor: e.target.value })}
                            style={styles.input}
                            placeholder="e.g. Sarah Johnson"
                        />
                    </div>
                    <div style={styles.formRow}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Day</label>
                            <select
                                value={newClass.day}
                                onChange={(e) => setNewClass({ ...newClass, day: e.target.value })}
                                style={styles.input}
                            >
                                <option>Monday</option>
                                <option>Tuesday</option>
                                <option>Wednesday</option>
                                <option>Thursday</option>
                                <option>Friday</option>
                                <option>Saturday</option>
                                <option>Sunday</option>
                            </select>
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Time</label>
                            <input
                                type="time"
                                required
                                value={newClass.time}
                                onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                                style={styles.input}
                            />
                        </div>
                    </div>
                    <div style={styles.formRow}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Duration (min)</label>
                            <input
                                type="number"
                                required
                                value={newClass.duration}
                                onChange={(e) => setNewClass({ ...newClass, duration: e.target.value })}
                                style={styles.input}
                                placeholder="60"
                            />
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Capacity</label>
                            <input
                                type="number"
                                required
                                value={newClass.capacity}
                                onChange={(e) => setNewClass({ ...newClass, capacity: e.target.value })}
                                style={styles.input}
                                placeholder="20"
                            />
                        </div>
                    </div>
                    <div style={styles.modalActions}>
                        <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            Create Class
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

const styles = {
    container: { padding: '0' },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2.5rem',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)', fontWeight: '500' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem',
    },
    cardContainer: {
        position: 'relative',
    },
    deleteBtn: {
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        padding: '0.5rem',
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
        borderRadius: '0.5rem',
        color: '#EF4444',
        cursor: 'pointer',
        transition: 'var(--ease-premium)',
        zIndex: 1,
    },
    form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '0.625rem' },
    label: { fontSize: '0.875rem', fontWeight: '700', color: 'var(--text-dim)' },
    input: {
        padding: '0.875rem 1rem',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '0.75rem',
        color: 'var(--text-main)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'var(--ease-premium)',
    },
    modalActions: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'flex-end',
        marginTop: '1.5rem',
    },
}

export default Classes
