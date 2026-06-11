import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, ShieldAlert, Lock, User as UserIcon } from 'lucide-react'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    const trimmedUsername = username.trim().toLowerCase()
    
    if (trimmedUsername === 'admin' && password === 'admin123') {
      const adminUser = {
        username: 'admin',
        name: 'Website Admin',
        handle: 'admin',
        role: 'admin',
        avatar: 'A',
        color: 'linear-gradient(135deg, #ef4444, #b91c1c)'
      }
      localStorage.setItem('vibe_current_user', JSON.stringify(adminUser))
      navigate('/')
    } else if (trimmedUsername === 'keerthan' && password === 'user123') {
      const regularUser = {
        username: 'keerthan',
        name: 'Keerthan Marnad',
        handle: 'keerthan_m',
        role: 'user',
        avatar: 'K',
        color: 'linear-gradient(135deg, #10b981, #3b82f6)'
      }
      localStorage.setItem('vibe_current_user', JSON.stringify(regularUser))
      navigate('/')
    } else {
      setError('Invalid username or password. Use "admin" / "admin123" or "keerthan" / "user123"')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <Sparkles size={40} color="#1d9bf0" />
          </div>
          <h1>Sign in to VibeStream</h1>
          <p className="login-subtitle">Connect and check authenticity with BharatShield</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && <div className="login-error">{error}</div>}

          <div className="input-group">
            <label htmlFor="username">Username</label>
            <div className="input-with-icon">
              <UserIcon size={18} className="input-icon" />
              <input
                type="text"
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}
