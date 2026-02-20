import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { FiMail, FiLock } from 'react-icons/fi'

export default function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await login(form)
            toast.success('Welcome back! 🌸')
            navigate('/app/home')
        } catch (err) {
            const detail = err.response?.data?.detail
            if (typeof detail === 'string') {
                toast.error(detail)
            } else if (Array.isArray(detail)) {
                toast.error(detail[0]?.msg || 'Login failed')
            } else {
                toast.error('Invalid credentials. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="card animate-fade-in">
            <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 mb-1">Welcome back! 👋</h2>
            <p className="text-sm text-gray-400 mb-6">Continue your story adventure</p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="form-label">📧 Email</label>
                    <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                        <input
                            id="login-email"
                            name="email"
                            type="email"
                            className="input-field pl-11"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="form-label">🔒 Password</label>
                    <div className="relative">
                        <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                        <input
                            id="login-password"
                            name="password"
                            type="password"
                            className="input-field pl-11"
                            placeholder="Your password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {loading
                    ? <LoadingSpinner message="Signing you in..." />
                    : (
                        <button type="submit" id="login-submit" className="btn-gradient w-full justify-center py-3.5">
                            🚀 Login
                        </button>
                    )
                }
            </form>

            <p className="text-center text-sm text-gray-400 mt-5">
                Don't have an account?{' '}
                <Link to="/register" className="font-extrabold text-purple-600 dark:text-purple-400 hover:underline">
                    Register here
                </Link>
            </p>
        </div>
    )
}
