import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMenu, FiSun, FiMoon, FiLogOut, FiUser, FiPlusCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function TopNavbar({ onMobileMenu }) {
    const { user, logout } = useAuth()
    const { dark, toggleDark } = useTheme()
    const navigate = useNavigate()
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const dropRef = useRef(null)

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropdownOpen(false) }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const handleLogout = () => { logout(); navigate('/') }
    const initial = (user?.username || user?.name || '?')[0].toUpperCase()

    return (
        <header className="sticky top-0 z-20 px-4 py-3 flex items-center gap-3">
            {/* Glass pill */}
            <div className="flex-1 flex items-center gap-3
                      bg-white/70 dark:bg-gray-900/70 backdrop-blur-md
                      border border-white/60 dark:border-gray-700/40
                      rounded-2xl shadow-lg shadow-purple-100/20 dark:shadow-purple-900/10
                      px-4 py-2.5">

                {/* Mobile hamburger */}
                <button
                    onClick={onMobileMenu}
                    className="lg:hidden p-1.5 rounded-xl text-gray-500 hover:bg-purple-100 dark:hover:bg-gray-800 transition-colors"
                    aria-label="Open menu"
                >
                    <FiMenu size={20} />
                </button>

                {/* Brand (mobile) */}
                <div className="flex items-center gap-1.5 lg:hidden">
                    <span className="text-xl">🌸</span>
                    <span className="font-black text-base bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                        BrainBloom
                    </span>
                </div>

                <div className="flex-1" />

                {/* Create story shortcut */}
                <Link to="/app/create"
                    className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl
                         bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold
                         hover:opacity-90 transition-opacity shadow-md">
                    <FiPlusCircle size={15} /> New Story
                </Link>

                {/* Dark mode toggle */}
                <button
                    onClick={toggleDark}
                    className="p-2 rounded-xl bg-purple-50 dark:bg-gray-800 text-purple-500 dark:text-yellow-400
                     hover:bg-purple-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Toggle dark mode"
                >
                    {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
                </button>

                {/* Avatar + dropdown */}
                <div className="relative" ref={dropRef}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500
                       flex items-center justify-center text-white font-black text-sm
                       hover:scale-105 transition-transform shadow-md"
                    >
                        {initial}
                    </button>

                    {dropdownOpen && (
                        <div className="absolute right-0 top-12 w-52 rounded-2xl overflow-hidden
                            bg-white dark:bg-gray-800 border border-purple-100 dark:border-gray-700
                            shadow-2xl shadow-purple-200/30 dark:shadow-purple-900/30 z-50 animate-fade-in">
                            <div className="px-4 py-3 border-b border-purple-50 dark:border-gray-700
                              bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                                <p className="font-extrabold text-sm text-gray-800 dark:text-gray-100">
                                    {user?.username || user?.name}
                                </p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{user?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 w-full px-4 py-3 text-sm font-bold text-red-500
                           hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            >
                                <FiLogOut size={15} /> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
