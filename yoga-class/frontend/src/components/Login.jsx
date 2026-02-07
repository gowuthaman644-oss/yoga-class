import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState(''); // simplified, not used currently
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Very simple "login" by just creating a user if not exists or getting via username
            // In a real app, this would be a proper login endpoint
            // For now, let's just assume we can get a user or create one
            const response = await axios.post('/api/users', { username, role: 'STUDENT', email: username + '@example.com' });
            onLogin(response.data);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('Login failed');
        }
    };

    return (
        <div className="login-form">
            <h2>Login</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Login / Register</button>
            </form>
        </div>
    );
};

export default Login;
