import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'

import AuthLayout from './layouts/AuthLayout'
import DashboardLayout from './layouts/DashboardLayout'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardHome from './pages/DashboardHome'
import CreateStoryPage from './pages/CreateStoryPage'
import HistoryPage from './pages/HistoryPage'
import AboutPage from './pages/AboutPage'

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <BrowserRouter>
                    {/* Global toast container */}
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            duration: 3500,
                            style: {
                                fontFamily: "'Nunito', sans-serif",
                                fontWeight: '700',
                                borderRadius: '16px',
                                padding: '12px 16px',
                            },
                        }}
                    />

                    <Routes>
                        {/* Public */}
                        <Route path="/" element={<LandingPage />} />

                        {/* Auth (redirect to /app if already logged in) */}
                        <Route element={<AuthLayout />}>
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                        </Route>

                        {/* Dashboard (protected, requires auth) */}
                        <Route path="/app" element={<DashboardLayout />}>
                            <Route index element={<Navigate to="/app/home" replace />} />
                            <Route path="home" element={<DashboardHome />} />
                            <Route path="create" element={<CreateStoryPage />} />
                            <Route path="history" element={<HistoryPage />} />
                            <Route path="about" element={<AboutPage />} />
                        </Route>

                        {/* Catch-all */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </ThemeProvider>
    )
}
