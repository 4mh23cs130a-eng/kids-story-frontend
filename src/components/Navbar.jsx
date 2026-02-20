import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()
    const token = localStorage.getItem('token')

    const isAuthPage = ['/', '/login', '/register'].includes(location.pathname)

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/')
    }

    return (
        <nav className="navbar">
            <Link to={token ? '/dashboard' : '/'} className="navbar-brand">
                🌸 BrainBloom
            </Link>

            <div className="navbar-links">
                {token ? (
                    <>
                        <Link
                            to="/dashboard"
                            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                        >
                            ✨ Dashboard
                        </Link>
                        <Link
                            to="/my-stories"
                            className={`nav-link ${location.pathname === '/my-stories' ? 'active' : ''}`}
                        >
                            📚 My Stories
                        </Link>
                        <button className="btn btn-outline nav-logout" onClick={handleLogout}>
                            👋 Logout
                        </button>
                    </>
                ) : (
                    !isAuthPage && (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary">Register</Link>
                        </>
                    )
                )}
            </div>
        </nav>
    )
}
