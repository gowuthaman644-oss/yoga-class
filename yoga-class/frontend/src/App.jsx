import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import ClassList from './components/ClassList'
import Login from './components/Login'
import './App.css'

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  return (
    <Router>
      <div className="container">
        <nav>
          <h1>Yoga Class Tracker</h1>
          <ul>
            <li><Link to="/">Home</Link></li>
            {!user ? (
              <li><Link to="/login">Login</Link></li>
            ) : (
              <li><span>Welcome, {user.username}</span></li>
            )}
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<ClassList user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
