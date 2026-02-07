import { mockSchedule } from '../data/mockData'

const Schedule = () => {
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Schedule</h1>
                    <p style={styles.subtitle}>Weekly class schedule</p>
                </div>
            </div>

            {/* Schedule Grid */}
            <div style={styles.scheduleGrid}>
                {mockSchedule.map(day => (
                    <div key={day.id} style={styles.dayCard}>
                        <h3 style={styles.dayTitle}>{day.day}</h3>
                        <div style={styles.classList}>
                            {day.classes.map((classItem, index) => (
                                <div key={index} style={styles.classItem}>
                                    <div style={styles.classTime}>{classItem.time}</div>
                                    <div style={styles.classDetails}>
                                        <h4 style={styles.className}>{classItem.name}</h4>
                                        <p style={styles.classInfo}>{classItem.instructor}</p>
                                        <p style={styles.classInfo}>{classItem.room}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const styles = {
    container: {
        padding: '0',
    },
    header: {
        marginBottom: '2rem',
    },
    title: {
        fontSize: '2.25rem',
        fontWeight: '800',
        color: '#F8FAFC',
        marginBottom: '0.5rem',
    },
    subtitle: {
        fontSize: '1rem',
        color: '#94A3B8',
    },
    scheduleGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
    },
    dayCard: {
        padding: '1.5rem',
        background: 'rgba(30, 41, 59, 0.6)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '1rem',
    },
    dayTitle: {
        fontSize: '1.25rem',
        fontWeight: '700',
        color: '#F8FAFC',
        marginBottom: '1.5rem',
        paddingBottom: '0.75rem',
        borderBottom: '2px solid rgba(139, 92, 246, 0.5)',
    },
    classList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    classItem: {
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        background: 'rgba(51, 65, 85, 0.3)',
        borderRadius: '0.75rem',
        borderLeft: '3px solid #8B5CF6',
    },
    classTime: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#8B5CF6',
        minWidth: '70px',
    },
    classDetails: {
        flex: 1,
    },
    className: {
        fontSize: '1rem',
        fontWeight: '600',
        color: '#F8FAFC',
        marginBottom: '0.25rem',
    },
    classInfo: {
        fontSize: '0.875rem',
        color: '#94A3B8',
        marginBottom: '0.125rem',
    },
}

export default Schedule
