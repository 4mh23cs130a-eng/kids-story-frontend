import { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import TopNavbar from '../components/TopNavbar'
import BottomNav from '../components/BottomNav'

export default function DashboardLayout() {
    const { isAuthenticated, loading } = useAuth()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-950 dark:to-gray-900">
                <div className="text-center">
                    <div className="text-5xl mb-4 animate-bounce">🌸</div>
                    <p className="font-extrabold text-purple-500 text-lg animate-pulse">Loading BrainBloom...</p>
                </div>
            </div>
        )
    }

    if (!isAuthenticated) return <Navigate to="/login" replace />

    return (
        <div className="flex h-screen overflow-hidden font-nunito
                    bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50
                    dark:from-gray-950 dark:via-gray-900 dark:to-slate-900">

            {/* ── Animated background blobs ── */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full
                        bg-gradient-to-br from-purple-300/20 to-violet-400/20 blur-3xl animate-float" />
                <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full
                        bg-gradient-to-br from-pink-300/20 to-rose-400/20 blur-3xl animate-float"
                    style={{ animationDelay: '2s' }} />
                <div className="absolute -bottom-32 left-1/3 w-[450px] h-[450px] rounded-full
                        bg-gradient-to-br from-cyan-300/15 to-blue-400/15 blur-3xl animate-float"
                    style={{ animationDelay: '1s' }} />
            </div>

            {/* ── Sidebar (desktop) ── */}
            <Sidebar
                collapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                mobileOpen={sidebarOpen}
                onMobileClose={() => setSidebarOpen(false)}
            />

            {/* ── Mobile overlay ── */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ── Main content ── */}
            <div className="flex-1 flex flex-col min-w-0 relative z-10">
                <TopNavbar
                    onMobileMenu={() => setSidebarOpen(true)}
                    onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                />

                <main className="flex-1 overflow-y-auto">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
                        <Outlet />
                    </div>
                </main>

                <BottomNav />
            </div>
        </div>
    )
}
