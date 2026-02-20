import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AuthLayout() {
    const { isAuthenticated } = useAuth()
    if (isAuthenticated) return <Navigate to="/app/home" replace />

    return (
        <div className="min-h-screen flex items-center justify-center p-4
                    bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100
                    dark:from-gray-950 dark:via-purple-950 dark:to-gray-900">
            {/* Decorative blobs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden>
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-300/30 dark:bg-purple-800/20
                        rounded-full blur-3xl animate-pulse-soft" />
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-300/30 dark:bg-pink-900/20
                        rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative z-10 w-full max-w-md animate-fade-in">
                <div className="text-center mb-6">
                    <span className="text-5xl">🌸</span>
                    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500
                         bg-clip-text text-transparent mt-2">
                        BrainBloom
                    </h1>
                </div>
                <Outlet />
            </div>
        </div>
    )
}
