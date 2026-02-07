// Mock Members Data
export const mockMembers = [
    {
        id: 1,
        name: 'Aarav Sharma',
        email: 'aarav.sharma@email.com',
        phone: '+91 98765 43210',
        joinDate: '15 Feb 2025',
        status: 'Active',
        membershipType: 'Premium',
        avatar: null,
    },
    {
        id: 2,
        name: 'Priya Patel',
        email: 'priya.patel@email.com',
        phone: '+91 98123 45678',
        joinDate: '01 Aug 2024',
        status: 'Active',
        membershipType: 'Basic',
        avatar: null,
    },
    {
        id: 3,
        name: 'Rohan Mehta',
        email: 'rohan.mehta@email.com',
        phone: '+91 98765 54321',
        joinDate: '10 Nov 2024',
        status: 'Expired',
        membershipType: 'Premium',
        avatar: null,
    },
    {
        id: 4,
        name: 'Ananya Reddy',
        email: 'ananya.reddy@email.com',
        phone: '+91 98765 98765',
        joinDate: '15 Dec 2024',
        status: 'Active',
        membershipType: 'Basic',
        avatar: null,
    },
    {
        id: 5,
        name: 'Vikram Singh',
        email: 'vikram.singh@email.com',
        phone: '+91 91234 56789',
        joinDate: '20 Jan 2025',
        status: 'Active',
        membershipType: 'Premium',
        avatar: null,
    },
    {
        id: 6,
        name: 'Kavya Iyer',
        email: 'kavya.iyer@email.com',
        phone: '+91 98765 12345',
        joinDate: '05 Dec 2024',
        status: 'Active',
        membershipType: 'Basic',
        avatar: null,
    },
]

// Mock Classes Data
export const mockClasses = [
    {
        id: 1,
        name: 'Morning Hatha',
        time: '06:30 AM',
        instructor: 'Guru Sharma',
        capacity: 20,
        enrolled: 18,
        type: 'Hatha',
    },
    {
        id: 2,
        name: 'Vinyasa Flow',
        time: '07:00 AM',
        instructor: 'Aditi Desai',
        capacity: 15,
        enrolled: 12,
        type: 'Vinyasa',
    },
    {
        id: 3,
        name: 'Power Yoga',
        time: '07:00 PM',
        instructor: 'Tara Verma',
        capacity: 18,
        enrolled: 18,
        type: 'Power',
    },
    {
        id: 4,
        name: 'Evening Vinyasa',
        time: '05:00 PM',
        instructor: 'Diya Rao',
        capacity: 20,
        enrolled: 15,
        type: 'Vinyasa',
    },
    {
        id: 5,
        name: 'Yin Yoga',
        time: '08:00 PM',
        instructor: 'Maya Rao',
        capacity: 10,
        enrolled: 8,
        type: 'Yin',
    },
]

// Mock Attendance Data
export const mockAttendance = [
    {
        id: 1,
        memberName: 'Aarav Sharma',
        className: 'Morning Hatha',
        date: '2026-02-02',
        time: '06:30 AM',
        status: 'Present',
    },
    {
        id: 2,
        memberName: 'Priya Patel',
        className: 'Vinyasa Flow',
        date: '2026-02-02',
        time: '07:00 AM',
        status: 'Present',
    },
    {
        id: 3,
        memberName: 'Vikram Singh',
        className: 'Power Yoga',
        date: '2026-02-01',
        time: '07:00 PM',
        status: 'Present',
    },
    {
        id: 4,
        memberName: 'Kavya Iyer',
        className: 'Evening Vinyasa',
        date: '2026-02-01',
        time: '05:00 PM',
        status: 'Present',
    },
]

// Mock Payment Data
export const mockPayments = [
    {
        id: 1,
        memberName: 'Aarav Sharma',
        amount: 5000,
        date: '2026-02-01',
        status: 'Paid',
        method: 'UPI',
        plan: 'Premium Monthly',
    },
    {
        id: 2,
        memberName: 'Priya Patel',
        amount: 3000,
        date: '2026-01-28',
        status: 'Paid',
        method: 'Card',
        plan: 'Basic Monthly',
    },
    {
        id: 3,
        memberName: 'Rohan Mehta',
        amount: 5000,
        date: '2026-01-15',
        status: 'Overdue',
        method: 'Cash',
        plan: 'Premium Monthly',
    },
    {
        id: 4,
        memberName: 'Vikram Singh',
        amount: 5000,
        date: '2026-01-25',
        status: 'Paid',
        method: 'UPI',
        plan: 'Premium Monthly',
    },
    {
        id: 5,
        memberName: 'Ananya Reddy',
        amount: 3000,
        date: '2026-02-02',
        status: 'Pending',
        method: 'UPI',
        plan: 'Basic Monthly',
    },
]

// Mock Weekly Attendance Chart Data
export const weeklyAttendanceData = [
    { day: 'Mon', attendance: 45 },
    { day: 'Tue', attendance: 52 },
    { day: 'Wed', attendance: 48 },
    { day: 'Thu', attendance: 61 },
    { day: 'Fri', attendance: 55 },
    { day: 'Sat', attendance: 67 },
    { day: 'Sun', attendance: 58 },
]

// Mock Monthly Revenue Chart Data
export const monthlyRevenueData = [
    { month: 'Jul', revenue: 35000 },
    { month: 'Aug', revenue: 42000 },
    { month: 'Sep', revenue: 38000 },
    { month: 'Oct', revenue: 45000 },
    { month: 'Nov', revenue: 48000 },
    { month: 'Dec', revenue: 52000 },
]

// Advanced Reports Mock Data
export const registrationTrendData = [
    { month: 'Sep', members: 45 },
    { month: 'Oct', members: 52 },
    { month: 'Nov', members: 68 },
    { month: 'Dec', members: 85 },
    { month: 'Jan', members: 110 },
    { month: 'Feb', members: 145 },
]

export const revenueByClassData = [
    { name: 'Hatha', value: 35000 },
    { name: 'Vinyasa', value: 45000 },
    { name: 'Power', value: 30000 },
    { name: 'Yin', value: 15000 },
]

export const attendanceByInstructorData = [
    { name: 'Guru Sharma', attendance: 245 },
    { name: 'Aditi Desai', attendance: 198 },
    { name: 'Tara Verma', attendance: 215 },
    { name: 'Diya Rao', attendance: 180 },
    { name: 'Maya Rao', attendance: 120 },
]


// Mock Statistics
export const mockStats = {
    totalMembers: 12,
    activeMembers: 11,
    todayAttendance: 8,
    monthlyRevenue: 45000,
    totalRecords: 10,
    thisWeekAttendance: 0,
}

// Mock Schedule Data
export const mockSchedule = [
    {
        id: 1,
        day: 'Monday',
        classes: [
            { time: '06:30 AM', name: 'Morning Hatha', instructor: 'Guru Sharma', room: 'Studio A' },
            { time: '05:00 PM', name: 'Evening Vinyasa', instructor: 'Diya Rao', room: 'Studio B' },
            { time: '07:00 PM', name: 'Power Yoga', instructor: 'Tara Verma', room: 'Studio A' },
        ],
    },
    {
        id: 2,
        day: 'Tuesday',
        classes: [
            { time: '07:00 AM', name: 'Vinyasa Flow', instructor: 'Aditi Desai', room: 'Studio A' },
            { time: '06:00 PM', name: 'Yin Yoga', instructor: 'Maya Rao', room: 'Studio B' },
        ],
    },
    {
        id: 3,
        day: 'Wednesday',
        classes: [
            { time: '06:30 AM', name: 'Morning Hatha', instructor: 'Guru Sharma', room: 'Studio A' },
            { time: '05:00 PM', name: 'Evening Vinyasa', instructor: 'Diya Rao', room: 'Studio B' },
            { time: '07:00 PM', name: 'Power Yoga', instructor: 'Tara Verma', room: 'Studio A' },
        ],
    },
    {
        id: 4,
        day: 'Thursday',
        classes: [
            { time: '07:00 AM', name: 'Vinyasa Flow', instructor: 'Aditi Desai', room: 'Studio A' },
            { time: '08:00 PM', name: 'Yin Yoga', instructor: 'Maya Rao', room: 'Studio B' },
        ],
    },
    {
        id: 5,
        day: 'Friday',
        classes: [
            { time: '06:30 AM', name: 'Morning Hatha', instructor: 'Guru Sharma', room: 'Studio A' },
            { time: '05:00 PM', name: 'Evening Vinyasa', instructor: 'Diya Rao', room: 'Studio B' },
            { time: '07:00 PM', name: 'Power Yoga', instructor: 'Tara Verma', room: 'Studio A' },
        ],
    },
    {
        id: 6,
        day: 'Saturday',
        classes: [
            { time: '07:00 AM', name: 'Vinyasa Flow', instructor: 'Aditi Desai', room: 'Studio A' },
            { time: '09:00 AM', name: 'Morning Hatha', instructor: 'Guru Sharma', room: 'Studio B' },
            { time: '06:00 PM', name: 'Power Yoga', instructor: 'Tara Verma', room: 'Studio A' },
        ],
    },
    {
        id: 7,
        day: 'Sunday',
        classes: [
            { time: '08:00 AM', name: 'Vinyasa Flow', instructor: 'Aditi Desai', room: 'Studio A' },
            { time: '10:00 AM', name: 'Yin Yoga', instructor: 'Maya Rao', room: 'Studio B' },
        ],
    },
]
