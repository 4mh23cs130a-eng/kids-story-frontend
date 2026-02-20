import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiHome, FiBook, FiClock, FiInfo, FiLogOut, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const NAV_ITEMS = [
    { to: '/app/home', icon: FiHome, label: 'Home', emoji: '🏠' },
    { to: '/app/create', icon: FiBook, label: 'Create Story', emoji: '✨' },
    { to: '/app/history', icon: FiClock, label: 'My Stories', emoji: '📚' },
    { to: '/app/about', icon: FiInfo, label: 'About', emoji: 'ℹ️' },
]

export default function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onMobileClose }) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <>
            {/* Desktop sidebar */}
            <aside className={`
        hidden lg:flex flex-col
        ${collapsed ? 'w-20' : 'w-64'}
        h-full flex-shrink-0 relative z-20
        transition-all duration-300 ease-in-out
      `}>
                {/* Glass panel */}
                <div className="flex flex-col h-full mx-2 my-3 rounded-3xl overflow-hidden
                        bg-white/80 dark:bg-gray-900/80 backdrop-blur-md
                        border border-white/60 dark:border-gray-700/50
                        shadow-xl shadow-purple-100/40 dark:shadow-purple-900/20">

                    {/* Logo */}
                    <div className="px-4 py-5 border-b border-purple-100/60 dark:border-gray-700/40">
                        {collapsed ? (
                            <div className="text-3xl text-center">🌸</div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">🌸</span>
                                <div>
                                    <h1 className="text-base font-black bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                        BrainBloom
                                    </h1>
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold">Kids Story AI</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Nav items */}
                    <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                        {NAV_ITEMS.map(({ to, icon: Icon, label, emoji }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-2xl font-bold text-sm
                  transition-all duration-200 group
                  ${isActive
                                        ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-gray-800/50 hover:text-purple-600 dark:hover:text-purple-400'}
                `}
                                title={collapsed ? label : undefined}
                            >
                                <span className="text-lg shrink-0">{emoji}</span>
                                {!collapsed && <span>{label}</span>}
                            </NavLink>
                        ))}
                    </nav>

                    {/* User + logout */}
                    <div className="px-2 py-3 border-t border-purple-100/60 dark:border-gray-700/40">
                        {!collapsed && (
                            <div className="flex items-center gap-2 px-3 py-2 mb-2
                              bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20
                              rounded-2xl">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400
                                flex items-center justify-center text-sm font-black text-white shrink-0">
                                    {(user?.username || user?.name || '?')[0].toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-extrabold text-gray-700 dark:text-gray-200 truncate">
                                        {user?.username || user?.name || 'User'}
                                    </p>
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">{user?.email || ''}</p>
                                </div>
                            </div>
                        )}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 w-full px-3 py-2.5 rounded-2xl text-sm font-bold
                         text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title={collapsed ? 'Logout' : undefined}
                        >
                            <FiLogOut size={16} className="shrink-0" />
                            {!collapsed && <span>Logout</span>}
                        </button>
                    </div>

                    {/* Collapse toggle */}
                    <button
                        onClick={onToggleCollapse}
                        className="absolute -right-3 top-24 w-6 h-6 rounded-full
                       bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg
                       flex items-center justify-center hover:scale-110 transition-transform z-10"
                    >
                        {collapsed ? <FiChevronRight size={12} /> : <FiChevronLeft size={12} />}
                    </button>
                </div>
            </aside>

            {/* Mobile slide-in sidebar */}
            <aside className={`
        lg:hidden fixed inset-y-0 left-0 z-40 w-64
        transform transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="flex flex-col h-full m-3 rounded-3xl overflow-hidden
                        bg-white/95 dark:bg-gray-900/95 backdrop-blur-md
                        border border-white/60 dark:border-gray-700/50 shadow-2xl">

                    <div className="flex items-center justify-between px-4 py-5 border-b border-purple-100/60 dark:border-gray-700/40">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">🌸</span>
                            <h1 className="text-base font-black bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                BrainBloom
                            </h1>
                        </div>
                        <button onClick={onMobileClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold px-1">✕</button>
                    </div>

                    <nav className="flex-1 px-2 py-4 space-y-1">
                        {NAV_ITEMS.map(({ to, label, emoji }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={onMobileClose}
                                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-2xl font-bold text-sm transition-all
                  ${isActive
                                        ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/30 text-purple-700 dark:text-purple-300'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-gray-800/50 hover:text-purple-600'}
                `}
                            >
                                <span className="text-lg">{emoji}</span>
                                <span>{label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="px-2 py-3 border-t border-purple-100/60 dark:border-gray-700/40">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 w-full px-3 py-2.5 rounded-2xl text-sm font-bold
                         text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <FiLogOut size={16} /> Logout
                        </button>
                    </div>
                </div>
            </aside>
        </>
    )
}
