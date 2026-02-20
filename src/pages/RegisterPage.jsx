import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { FiUser, FiMail, FiLock, FiAtSign } from 'react-icons/fi'

export default function RegisterPage() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', email: '', password: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return }
        setLoading(true)
        try {
            await register(form)
            toast.success('Account created! Please login 🌸')
            navigate('/login')
        } catch (err) {
            const detail = err.response?.data?.detail
            if (typeof detail === 'string') {
                toast.error(detail)
            } else if (Array.isArray(detail)) {
                // Pydantic validation errors come as an array
                toast.error(detail[0]?.msg || 'Registration failed')
            } else {
                toast.error('Registration failed. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="card animate-fade-in">
            <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 mb-1">Create account 🌱</h2>
            <p className="text-sm text-gray-400 mb-6">Join BrainBloom and start your story journey!</p>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username */}
                <div>
                    <label className="form-label">👤 Username</label>
                    <div className="relative">
                        <FiAtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                        <input
                            id="reg-username"
                            name="username"
                            type="text"
                            className="input-field pl-11"
                            placeholder="e.g. leo123"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="form-label">📧 Email</label>
                    <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                        <input
                            id="reg-email"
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

                {/* Password */}
                <div>
                    <label className="form-label">🔒 Password</label>
                    <div className="relative">
                        <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                        <input
                            id="reg-password"
                            name="password"
                            type="password"
                            className="input-field pl-11"
                            placeholder="Min. 6 characters"
                            value={form.password}
                            onChange={handleChange}
                            required
                            minLength={6}
                        />
                    </div>
                </div>

                {loading
                    ? <LoadingSpinner message="Creating your account..." />
                    : (
                        <button type="submit" id="reg-submit" className="btn-gradient w-full justify-center py-3.5">
                            🚀 Create Account
                        </button>
                    )
                }
            </form>

            <p className="text-center text-sm text-gray-400 mt-5">
                Already have an account?{' '}
                <Link to="/login" className="font-extrabold text-purple-600 dark:text-purple-400 hover:underline">
                    Login here
                </Link>
            </p>
        </div>
    )
}
