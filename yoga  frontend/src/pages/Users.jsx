import { useState, useEffect } from 'react'
import { Search, UserPlus, Shield, Edit, Trash2 } from 'lucide-react'
import Button from '../components/Button'
import UserCard from '../components/UserCard'
import Modal from '../components/Modal'
import { toast } from '../components/ToastContainer'
import { api } from '../services/api'

const Users = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [editingUser, setEditingUser] = useState(null)
    const [newUser, setNewUser] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER',
    })

    const fetchUsers = async () => {
        try {
            setLoading(true)
            const data = await api.get('/users')
            setUsers(data)
            setError(null)
        } catch (err) {
            console.error("Error fetching users:", err)
            setError(err.message || "Could not load users.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const handleAddUser = async (e) => {
        e.preventDefault()
        try {
            await api.post('/users', newUser)
            toast.success(`User ${newUser.username} added successfully!`)
            setIsAddModalOpen(false)
            setNewUser({ username: '', email: '', password: '', role: 'USER' })
            fetchUsers()
        } catch (err) {
            toast.error(err.message || "Failed to add user")
        }
    }

    const handleEdit = (user) => {
        setEditingUser(user)
        setNewUser({
            username: user.username,
            email: user.email,
            password: '',
            role: user.role,
        })
        setIsEditModalOpen(true)
    }

    const handleUpdateUser = async (e) => {
        e.preventDefault()
        try {
            await api.put(`/users/${editingUser.id}`, newUser)
            toast.success(`User ${newUser.username} updated successfully!`)
            setIsEditModalOpen(false)
            setEditingUser(null)
            setNewUser({ username: '', email: '', password: '', role: 'USER' })
            fetchUsers()
        } catch (err) {
            toast.error(err.message || "Failed to update user")
        }
    }

    const handleDelete = async (user) => {
        if (confirm(`Are you sure you want to delete ${user.username}?`)) {
            try {
                await api.delete(`/users/${user.id}`)
                toast.success(`User ${user.username} deleted successfully!`)
                fetchUsers()
            } catch (err) {
                toast.error(err.message || "Failed to delete user")
            }
        }
    }

    const filteredUsers = users.filter(user =>
        (user.username?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (user.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    )

    if (loading && users.length === 0) return <div style={{ color: 'var(--text-main)', padding: '2rem', textAlign: 'center' }}>Loading Users...</div>
    if (error && users.length === 0) return <div style={{ color: '#EF4444', padding: '2rem', textAlign: 'center' }}>{error}</div>

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Admin & Staff</span></h1>
                    <p style={styles.subtitle}>Manage system users and permissions</p>
                </div>
                <Button variant="primary" icon={UserPlus} onClick={() => setIsAddModalOpen(true)}>
                    Add User
                </Button>
            </div>

            <div style={styles.filters}>
                <div style={styles.searchBox}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search by username or email"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={styles.searchInput}
                    />
                </div>
            </div>

            <div style={styles.grid}>
                {filteredUsers.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New User">
                <form onSubmit={handleAddUser} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Username</label>
                        <input
                            type="text"
                            required
                            value={newUser.username}
                            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                            style={styles.input}
                            placeholder="username"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            required
                            value={newUser.email}
                            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                            style={styles.input}
                            placeholder="email@example.com"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            required
                            value={newUser.password}
                            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                            style={styles.input}
                            placeholder="••••••••"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Role</label>
                        <select
                            value={newUser.role}
                            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                            style={styles.input}
                        >
                            <option value="USER">Staff/User</option>
                            <option value="ADMIN">Administrator</option>
                        </select>
                    </div>
                    <div style={styles.modalActions}>
                        <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="primary">Add User</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit User">
                <form onSubmit={handleUpdateUser} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Username</label>
                        <input
                            type="text"
                            required
                            value={newUser.username}
                            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            required
                            value={newUser.email}
                            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>New Password (Optional)</label>
                        <input
                            type="password"
                            value={newUser.password}
                            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                            style={styles.input}
                            placeholder="Leave blank to keep current"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Role</label>
                        <select
                            value={newUser.role}
                            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                            style={styles.input}
                        >
                            <option value="USER">Staff/User</option>
                            <option value="ADMIN">Administrator</option>
                        </select>
                    </div>
                    <div style={styles.modalActions}>
                        <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="primary">Update User</Button>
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
        alignItems: 'flex-start',
        marginBottom: '2rem',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '800',
        color: 'var(--text-main)',
        marginBottom: '0.5rem',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: { fontSize: '1rem', color: 'var(--text-dim)' },
    filters: { marginBottom: '2rem' },
    searchBox: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--glass-surface)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1rem',
        boxShadow: 'var(--card-shadow)',
    },
    searchInput: {
        flex: 1,
        background: 'transparent',
        border: 'none',
        color: 'var(--text-main)',
        fontSize: '1rem',
        outline: 'none',
        fontWeight: '500',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem',
    },
    form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    label: { fontSize: '0.875rem', fontWeight: '700', color: 'var(--text-dim)' },
    input: {
        padding: '0.75rem 1.25rem',
        background: 'rgba(var(--text-main-rgb, 255,255,255), 0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '0.75rem',
        color: 'var(--text-main)',
        fontSize: '1rem',
        transition: 'var(--ease-premium)',
    },
    modalActions: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'flex-end',
        marginTop: '1rem',
    },
}

export default Users
