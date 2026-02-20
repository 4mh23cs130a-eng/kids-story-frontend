import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const TABS = [
    { to: '/app/home', emoji: '🏠', label: 'Home' },
    { to: '/app/create', emoji: '✨', label: 'Create' },
    { to: '/app/history', emoji: '📚', label: 'Stories' },
    { to: '/app/about', emoji: 'ℹ️', label: 'About' },
]

export default function BottomNav() {
    const { isAuthenticated } = useAuth()
    if (!isAuthenticated) return null

    return (
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30
                    bg-white/80 dark:bg-gray-900/80 backdrop-blur-md
                    border-t border-purple-100/60 dark:border-gray-700/40
                    shadow-[0_-4px_24px_rgba(139,92,246,0.12)]">
            <div className="flex items-center justify-around px-2 py-2">
                {TABS.map(({ to, emoji, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `
              flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl
              transition-all duration-200 text-xs font-bold
              ${isActive
                                ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/40 scale-110'
                                : 'text-gray-400 dark:text-gray-500 hover:text-purple-500'}
            `}
                    >
                        <span className="text-xl leading-none">{emoji}</span>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </div>
            {/* iOS safe area */}
            <div className="h-safe-bottom" />
        </nav>
    )
}
