import { useState, useEffect } from 'react'
import { Plus, Search, Filter, Mail, Phone, Calendar, User, Edit, Trash2, UserX } from 'lucide-react'
import Button from '../components/Button'
import MemberCard from '../components/MemberCard'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import { toast } from '../components/ToastContainer'
import { api } from '../services/api'

const Members = () => {
    const [members, setMembers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [newMember, setNewMember] = useState({
        name: '',
        email: '',
        phone: '',
        membershipType: 'Monthly',
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0]
    })

    const fetchMembers = async () => {
        try {
            setLoading(true)
            const data = await api.get('/members')
            setMembers(data)
            setError(null)
        } catch (err) {
            setError(err.message || "Failed to load members")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMembers()
    }, [])

    const handleAddMember = async (e) => {
        e.preventDefault()
        try {
            await api.post('/members', newMember)
            toast.success(`${newMember.name} added successfully!`)
            setIsAddModalOpen(false)
            setNewMember({
                name: '',
                email: '',
                phone: '',
                membershipType: 'Monthly',
                status: 'Active',
                joinDate: new Date().toISOString().split('T')[0]
            })
            fetchMembers()
        } catch (err) {
            toast.error("Failed to add member")
        }
    }

    const handleDeleteMember = async (id, name) => {
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await api.delete(`/members/${id}`)
                toast.success(`${name} removed successfully`)
                fetchMembers()
            } catch (err) {
                toast.error("Failed to delete member")
            }
        }
    }

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (loading && members.length === 0) return <div style={{ color: 'var(--text-main)', padding: '2rem', textAlign: 'center' }}>Loading Members...</div>
    if (error && members.length === 0) return <div style={{ color: '#EF4444', padding: '2rem', textAlign: 'center' }}>{error}</div>

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}><span className="gradient-text">Members</span></h1>
                    <p style={styles.subtitle}>Manage and track your yoga community</p>
                </div>
                <Button variant="primary" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
                    Add New Member
                </Button>
            </div>

            <div style={styles.filters}>
                <div style={styles.searchBox}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search by name or email"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={styles.searchInput}
                    />
                </div>
                <div style={styles.filterGroup}>
                    <Filter size={20} color="var(--text-muted)" />
                    <select style={styles.select}>
                        <option>All Membership Types</option>
                        <option>Monthly</option>
                        <option>Quarterly</option>
                        <option>Annual</option>
                    </select>
                </div>
            </div>

            <div style={styles.grid}>
                {filteredMembers.length > 0 ? (
                    filteredMembers.map(member => (
                        <MemberCard
                            key={member.id}
                            member={member}
                            onDelete={() => handleDeleteMember(member.id, member.name)}
                        />
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1' }}>
                        <EmptyState
                            icon={UserX}
                            title="No Members Found"
                            message={searchTerm ? `No results for "${searchTerm}". Try a different name or email.` : "Your yoga community is looking a bit sparse. Why not add your first member?"}
                            actionText={searchTerm ? "Clear Search" : "Add New Member"}
                            onAction={() => searchTerm ? setSearchTerm('') : setIsAddModalOpen(true)}
                        />
                    </div>
                )}
            </div>

            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Member"
            >
                <form onSubmit={handleAddMember} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            type="text"
                            required
                            value={newMember.name}
                            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                            style={styles.input}
                            placeholder="John Doe"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            required
                            value={newMember.email}
                            onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                            style={styles.input}
                            placeholder="john@example.com"
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Phone Number</label>
                        <input
                            type="tel"
                            required
                            value={newMember.phone}
                            onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                            style={styles.input}
                            placeholder="+91 XXXXX XXXXX"
                        />
                    </div>
                    <div style={styles.formRow}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Membership Type</label>
                            <select
                                value={newMember.membershipType}
                                onChange={(e) => setNewMember({ ...newMember, membershipType: e.target.value })}
                                style={styles.input}
                            >
                                <option>Monthly</option>
                                <option>Quarterly</option>
                                <option>Annual</option>
                            </select>
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Status</label>
                            <select
                                value={newMember.status}
                                onChange={(e) => setNewMember({ ...newMember, status: e.target.value })}
                                style={styles.input}
                            >
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div style={styles.modalActions}>
                        <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                            Register Member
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
    filters: {
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    searchBox: {
        flex: 1,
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
    filterGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--glass-surface)',
        border: '1px solid var(--glass-border)',
        borderRadius: '1rem',
        boxShadow: 'var(--card-shadow)',
    },
    select: {
        background: 'transparent',
        border: 'none',
        color: 'var(--text-main)',
        fontSize: '0.95rem',
        outline: 'none',
        fontWeight: '600',
        cursor: 'pointer',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem',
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

export default Members
