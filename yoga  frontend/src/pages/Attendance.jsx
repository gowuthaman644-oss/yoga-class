import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Clock, Search, Filter, Calendar as CalendarIcon, User, Layers } from 'lucide-react'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import { toast } from '../components/ToastContainer'
import { api } from '../services/api'

import Modal from '../components/Modal'

const Attendance = () => {
    const [attendance, setAttendance] = useState([])
    const [classes, setClasses] = useState([])
    const [allMembers, setAllMembers] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedClass, setSelectedClass] = useState('All Classes')
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
    const [isModalOpen, setIsModalOpen] = useState(false)

    const fetchData = async () => {
        try {
            setLoading(true)
            const [attendanceData, classesData, membersData] = await Promise.all([
                api.get('/attendance').catch(() => []),
                api.get('/classes').catch(() => []),
                api.get('/members').catch(() => [])
            ])

            // Seed mock attendance if empty
            let finalAttendance = Array.isArray(attendanceData) ? attendanceData : []
            if (finalAttendance.length === 0) {
                const today = new Date().toISOString().split('T')[0]
                finalAttendance = [
                    { id: 'mock-1', classItem: { name: 'Morning Yoga Flow', time: '08:00 AM' }, member: { name: 'Alice Johnson' }, status: 'Present', date: today },
                    { id: 'mock-2', classItem: { name: 'Power Yoga', time: '10:00 AM' }, member: { name: 'Bob Smith' }, status: 'Absent', date: today },
                ]
            }

            // Seed mock classes if empty
            let finalClasses = Array.isArray(classesData) ? classesData : []
            if (finalClasses.length === 0) {
                finalClasses = [
                    { name: 'Morning Yoga Flow' },
                    { name: 'Power Yoga' },
                    { name: 'Vinyasa Flow' },
                    { name: 'Hatha Yoga' }
                ]
            }

            // Seed mock members if empty
            let finalMembers = Array.isArray(membersData) ? membersData : []
            if (finalMembers.length === 0) {
                finalMembers = [
                    { id: 1, name: 'Alice Johnson' },
                    { id: 2, name: 'Bob Smith' },
                    { id: 3, name: 'Charlie Brown' },
                    { id: 4, name: 'Diana Prince' },
                    { id: 5, name: 'Edward Norton' }
                ]
            }

            setAttendance(finalAttendance)
            setClasses(finalClasses)
            setAllMembers(finalMembers)
        } catch (err) {
            console.error("Failed to load attendance data", err)
            setAttendance([])
            setClasses([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleToggleStatus = (member, status) => {
        const targetClass = selectedClass !== 'All Classes' ? selectedClass : 'Morning Yoga Flow'

        // Remove existing record for this member/class/date if it exists
        const remaining = attendance.filter(r =>
            !(r.member?.name === member.name && r.classItem?.name === targetClass && r.date === selectedDate)
        )

        const newRecord = {
            id: Date.now() + Math.random(),
            classItem: {
                name: targetClass,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            },
            member: { name: member.name },
            status: status,
            date: selectedDate
        }

        setAttendance([newRecord, ...remaining])
        toast.success(`${member.name} marked ${status}`)
    }

    const filteredAttendance = attendance.filter(record => {
        const matchesClass = selectedClass === 'All Classes' || record.classItem?.name === selectedClass
        const matchesDate = !selectedDate || record.date === selectedDate
        return matchesClass && matchesDate
    })

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Present': return { color: '#10B981', icon: CheckCircle, bg: 'rgba(16, 185, 129, 0.1)' }
            case 'Absent': return { color: '#EF4444', icon: XCircle, bg: 'rgba(239, 68, 68, 0.1)' }
            case 'Late': return { color: '#F59E0B', icon: Clock, bg: 'rgba(245, 158, 11, 0.1)' }
            default: return { color: '#F59E0B', icon: Clock, bg: 'rgba(245, 158, 11, 0.1)' }
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Attendance Tracking</span></h1>
                    <p style={styles.subtitle}>Daily check-ins and session monitoring</p>
                </div>
                <div style={styles.actions}>
                    <div style={styles.filterGroup}>
                        <CalendarIcon size={18} color="var(--text-muted)" />
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            style={styles.dateInput}
                        />
                    </div>
                    <Button variant="primary" icon={CheckCircle} onClick={() => setIsModalOpen(true)}>Mark Attendance</Button>
                </div>
            </div>

            <div style={styles.filtersWrapper}>
                <div style={styles.filterPills}>
                    {['All Classes', ...classes.map(c => c.name)].map((cls) => (
                        <button
                            key={cls}
                            onClick={() => setSelectedClass(cls)}
                            style={{
                                ...styles.pill,
                                background: selectedClass === cls ? 'var(--grad-nebula)' : 'var(--glass-surface)',
                                color: selectedClass === cls ? '#FFFFFF' : 'var(--text-dim)',
                                border: selectedClass === cls ? 'none' : '1px solid var(--glass-border)',
                            }}
                        >
                            {cls}
                        </button>
                    ))}
                </div>
            </div>

            <div style={styles.tableContainer} className="hologram-card">
                {loading ? (
                    <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-dim)' }}>Loading records...</div>
                ) : (
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>Member</th>
                                <th style={styles.th}>Class</th>
                                <th style={styles.th}>Time</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Logged By</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAttendance.length > 0 ? (
                                filteredAttendance.map(record => {
                                    const status = getStatusStyle(record.status)
                                    return (
                                        <tr key={record.id} style={styles.tableRow}>
                                            <td style={styles.td}>
                                                <div style={styles.memberCell}>
                                                    <div style={styles.avatar}>{record.member?.name?.[0]}</div>
                                                    <span>{record.member?.name}</span>
                                                </div>
                                            </td>
                                            <td style={styles.td}>{record.classItem?.name}</td>
                                            <td style={styles.td}>{record.classItem?.time}</td>
                                            <td style={styles.td}>
                                                <div style={{ ...styles.statusBadge, color: status.color, background: status.bg }}>
                                                    <status.icon size={14} />
                                                    {record.status}
                                                </div>
                                            </td>
                                            <td style={styles.td}>Staff Member</td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" style={{ padding: '2rem' }}>
                                        <EmptyState
                                            icon={User}
                                            title="No Attendance Records"
                                            message={selectedDate ? `No check-ins found for ${selectedDate}.` : "The studio seems to be resting. Start marking attendance to see the data flow."}
                                            actionText="Mark Attendance"
                                            onAction={() => setIsModalOpen(true)}
                                        />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`Take Attendance - ${selectedClass !== 'All Classes' ? selectedClass : 'General Class'}`}
                width="600px"
            >
                <div style={styles.modalContent}>
                    <p style={styles.modalSubtitle}>Marking attendance for {selectedDate}</p>
                    <div style={styles.memberList}>
                        {allMembers.map(member => {
                            const currentStatus = attendance.find(r =>
                                r.member?.name === member.name &&
                                r.classItem?.name === (selectedClass !== 'All Classes' ? selectedClass : 'Morning Yoga Flow') &&
                                r.date === selectedDate
                            )?.status

                            return (
                                <div key={member.id} style={styles.memberItem}>
                                    <div style={styles.memberInfo}>
                                        <div style={styles.avatar}>{member.name[0]}</div>
                                        <span style={styles.memberName}>{member.name}</span>
                                    </div>
                                    <div style={styles.btnGroup}>
                                        <button
                                            onClick={() => handleToggleStatus(member, 'Present')}
                                            style={{
                                                ...styles.statusBtn,
                                                background: currentStatus === 'Present' ? '#10B981' : 'transparent',
                                                color: currentStatus === 'Present' ? '#FFF' : '#10B981',
                                                borderColor: '#10B981'
                                            }}
                                        >
                                            Present
                                        </button>
                                        <button
                                            onClick={() => handleToggleStatus(member, 'Absent')}
                                            style={{
                                                ...styles.statusBtn,
                                                background: currentStatus === 'Absent' ? '#EF4444' : 'transparent',
                                                color: currentStatus === 'Absent' ? '#FFF' : '#EF4444',
                                                borderColor: '#EF4444'
                                            }}
                                        >
                                            Absent
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div style={styles.modalFooter}>
                        <Button fullWidth onClick={() => setIsModalOpen(false)}>Done Marking</Button>
                    </div>
                </div>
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
    actions: { display: 'flex', gap: '1rem', alignItems: 'center' },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)', fontWeight: '500' },
    filterGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.625rem 1rem',
        background: 'var(--glass-surface)',
        borderRadius: '0.75rem',
        border: '1px solid var(--glass-border)',
    },
    dateInput: {
        background: 'transparent',
        border: 'none',
        color: 'var(--text-main)',
        fontSize: '0.9rem',
        outline: 'none',
        fontWeight: '600',
    },
    filtersWrapper: { marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' },
    filterPills: { display: 'flex', gap: '0.75rem' },
    pill: {
        padding: '0.625rem 1.25rem',
        borderRadius: '9999px',
        fontSize: '0.875rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'var(--ease-premium)',
        whiteSpace: 'nowrap',
    },
    tableContainer: { padding: '0 !important', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'separate', borderSpacing: '0' },
    tableHeader: { background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)' },
    th: {
        padding: '1.25rem 1.75rem',
        textAlign: 'left',
        fontSize: '0.8125rem',
        fontWeight: '700',
        color: 'var(--text-dim)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '1px solid var(--glass-border)',
    },
    td: {
        padding: '1.25rem 1.75rem',
        color: 'var(--text-dim)',
        fontSize: '0.95rem',
        fontWeight: '500',
        borderBottom: '1px solid var(--glass-border)',
        verticalAlign: 'middle',
    },
    memberCell: { display: 'flex', alignItems: 'center', gap: '1rem' },
    avatar: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        background: 'var(--grad-nebula)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontSize: '0.875rem',
        fontWeight: '800',
    },
    statusBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.375rem 0.875rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: '700',
    },
    tableRow: { transition: 'var(--ease-premium)' },
    modalContent: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    modalSubtitle: { fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '1rem' },
    memberList: { display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' },
    memberItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '0.75rem',
        border: '1px solid var(--glass-border)'
    },
    memberInfo: { display: 'flex', alignItems: 'center', gap: '1rem' },
    memberName: { fontSize: '1rem', fontWeight: '600', color: 'var(--text-main)' },
    btnGroup: { display: 'flex', gap: '0.5rem' },
    statusBtn: {
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem',
        fontSize: '0.8rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.3s',
        border: '1px solid'
    },
    modalFooter: { marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' },
}

export default Attendance
