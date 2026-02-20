import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Hydrate from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('bb_user')
        if (stored) {
            try { setUser(JSON.parse(stored)) } catch (_) { }
        }
        setLoading(false)
    }, [])

    // ── Login ────────────────────────────────────────────────────────────────────
    // Backend POST /auth/login body: { email, password }
    // Returns: { message, user_id, username, email }
    const login = async (credentials) => {
        const res = await api.post('/auth/login', {
            email: credentials.email,
            password: credentials.password,
        })

        const userData = {
            id: res.data.user_id,
            email: res.data.email || credentials.email,
            username: res.data.username || credentials.email.split('@')[0],
            name: res.data.username || credentials.email.split('@')[0],
        }
        setUser(userData)
        localStorage.setItem('bb_user', JSON.stringify(userData))
        localStorage.setItem('bb_token', String(res.data.user_id))
        return res
    }

    // ── Register ──────────────────────────────────────────────────────────────────
    // Backend POST /auth/register body: { username, email, password }
    const register = async (data) => {
        const res = await api.post('/auth/register', {
            username: data.username || data.email.split('@')[0],
            email: data.email,
            password: data.password,
        })
        return res
    }

    // ── Logout ────────────────────────────────────────────────────────────────────
    const logout = () => {
        setUser(null)
        localStorage.removeItem('bb_user')
        localStorage.removeItem('bb_token')
    }

    const isAuthenticated = Boolean(user)

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}

export default AuthContext
