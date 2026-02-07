import { useState, useEffect } from 'react';
import axios from 'axios';

const ClassList = ({ user }) => {
    const [classes, setClasses] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        try {
            const response = await axios.get('/api/classes');
            setClasses(response.data);
        } catch (err) {
            console.error("Error fetching classes", err);
        }
    };

    const handleBook = async (classId) => {
        if (!user) {
            setMessage('Please login to book a class');
            return;
        }
        try {
            await axios.post('/api/bookings', {
                user: { id: user.id },
                yogaClass: { id: classId },
                bookingTime: new Date(),
                status: 'CONFIRMED'
            });
            setMessage('Booking confirmed!');
        } catch (err) {
            console.error("Booking failed", err);
            setMessage('Booking failed');
        }
    };

    // Helper to create a dummy class if none exist (for demo)
    const createDummyClass = async () => {
        try {
            await axios.post('/api/classes', {
                title: 'Morning Yoga Flow',
                instructor: 'Sarah',
                description: 'Start your day with energy.',
                capacity: 20,
                durationMinutes: 60,
                scheduleTime: new Date().toISOString()
            });
            fetchClasses();
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div>
            <h2>Available Yoga Classes</h2>
            {message && <p>{message}</p>}
            {classes.length === 0 && (
                <button onClick={createDummyClass}>Create Demo Class</button>
            )}
            <div className="class-list">
                {classes.map(cls => (
                    <div key={cls.id} className="card">
                        <h3>{cls.title}</h3>
                        <p><strong>Instructor:</strong> {cls.instructor}</p>
                        <p>{cls.description}</p>
                        <p>Duration: {cls.durationMinutes} mins</p>
                        <button onClick={() => handleBook(cls.id)}>Book Class</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClassList;
