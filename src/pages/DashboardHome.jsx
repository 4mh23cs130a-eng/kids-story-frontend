import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getStories, getComics, getVideos } from '../services/api'
import { FiBookOpen, FiImage, FiPlay, FiArrowRight, FiPlus } from 'react-icons/fi'

const GREETINGS = ['✨ Let\'s create something magical!', '🌟 What adventure awaits today?', '🎨 Ready to imagine?', '📚 Your stories are waiting!']

export default function DashboardHome() {
    const { user } = useAuth()
    const [stats, setStats] = useState({ stories: 0, comics: 0, videos: 0 })
    const [loading, setLoading] = useState(true)
    const [greeting] = useState(GREETINGS[Math.floor(Math.random() * GREETINGS.length)])

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [s, c, v] = await Promise.all([getStories(), getComics(), getVideos()])
                setStats({
                    stories: (s.data || []).length,
                    comics: (c.data || []).length,
                    videos: (v.data || []).length,
                })
            } catch (_) { }
            finally { setLoading(false) }
        }
        fetchStats()
    }, [])

    const STAT_CARDS = [
        { label: 'Stories', value: stats.stories, icon: '📖', grad: 'from-violet-500 to-purple-600', bg: 'from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20', border: 'border-violet-200 dark:border-violet-800' },
        { label: 'Comics', value: stats.comics, icon: '🎨', grad: 'from-pink-500 to-rose-500', bg: 'from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20', border: 'border-pink-200 dark:border-pink-800' },
        { label: 'Videos', value: stats.videos, icon: '🎬', grad: 'from-cyan-500 to-blue-500', bg: 'from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20', border: 'border-cyan-200 dark:border-cyan-800' },
    ]

    return (
        <div className="space-y-8 animate-fade-in">

            {/* ── Welcome hero ── */}
            <div className="relative overflow-hidden rounded-3xl
                      bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500
                      text-white p-8 sm:p-10 shadow-2xl shadow-purple-300/40 dark:shadow-purple-900/40">
                {/* Decorative circles */}
                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    <div className="absolute -top-8 -right-8 w-36 h-36 bg-white/10 rounded-full" />
                    <div className="absolute bottom-0 right-16 w-20 h-20 bg-white/10 rounded-full" />
                    <div className="absolute top-1/2 right-8 w-12 h-12 bg-white/10 rounded-full" />
                </div>
                <div className="absolute top-4 right-4 text-4xl opacity-60 animate-bounce">🌸</div>
                <div className="absolute bottom-4 right-12 text-2xl opacity-40 animate-float">⭐</div>

                <div className="relative z-10">
                    <p className="text-purple-200 text-sm font-bold mb-1">{greeting}</p>
                    <h1 className="text-3xl sm:text-4xl font-black mb-2">
                        Hello, {user?.username || user?.name || 'Explorer'} 👋
                    </h1>
                    <p className="text-purple-100 mb-6">
                        Every great story starts with one idea. What's yours today?
                    </p>
                    <Link to="/app/create"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-700
                           font-extrabold rounded-2xl hover:bg-purple-50 transition-all shadow-lg
                           hover:scale-105 active:scale-95">
                        <FiPlus size={18} /> Create a Story
                    </Link>
                </div>
            </div>

            {/* ── Stats ── */}
            <div>
                <h2 className="text-sm font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                    Your Stats
                </h2>
                <div className="grid grid-cols-3 gap-3 sm:gap-5">
                    {STAT_CARDS.map((s, i) => (
                        <div key={s.label}
                            className={`relative overflow-hidden rounded-3xl border-2 ${s.border}
                             bg-gradient-to-br ${s.bg} p-5 sm:p-6 animate-fade-in
                             hover:scale-105 transition-transform duration-200 cursor-default`}
                            style={{ animationDelay: `${i * 0.1}s` }}>
                            {/* Big icon background */}
                            <div className="absolute -top-2 -right-2 text-5xl opacity-10">{s.icon}</div>
                            {/* Gradient dot */}
                            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${s.grad}
                              flex items-center justify-center text-xl mb-3 shadow-md`}>
                                {s.icon}
                            </div>
                            {loading
                                ? <div className="h-8 w-12 bg-purple-200 dark:bg-gray-700 rounded-xl animate-pulse mb-1" />
                                : <p className="text-3xl font-black text-gray-800 dark:text-gray-100 mb-1">{s.value}</p>
                            }
                            <p className="text-xs font-extrabold text-gray-500 dark:text-gray-400">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Quick actions ── */}
            <div>
                <h2 className="text-sm font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                    Quick Actions
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    <Link to="/app/create"
                        className="group relative overflow-hidden rounded-3xl p-6
                           bg-gradient-to-br from-violet-500 to-purple-600 text-white
                           shadow-lg shadow-purple-300/30 hover:shadow-purple-300/50
                           hover:scale-[1.02] transition-all duration-200">
                        <div className="absolute -top-4 -right-4 text-7xl opacity-10 group-hover:opacity-20 transition-opacity">📖</div>
                        <span className="text-3xl block mb-3">✨</span>
                        <p className="text-lg font-extrabold">Create a Story</p>
                        <p className="text-purple-200 text-sm mt-1">Generate AI stories, comics & videos</p>
                        <FiArrowRight size={20} className="mt-4 group-hover:translate-x-2 transition-transform" />
                    </Link>

                    <Link to="/app/history"
                        className="group relative overflow-hidden rounded-3xl p-6
                           bg-gradient-to-br from-pink-500 to-rose-500 text-white
                           shadow-lg shadow-pink-300/30 hover:shadow-pink-300/50
                           hover:scale-[1.02] transition-all duration-200">
                        <div className="absolute -top-4 -right-4 text-7xl opacity-10 group-hover:opacity-20 transition-opacity">📚</div>
                        <span className="text-3xl block mb-3">📚</span>
                        <p className="text-lg font-extrabold">View My Stories</p>
                        <p className="text-pink-100 text-sm mt-1">Browse, download & share your stories</p>
                        <FiArrowRight size={20} className="mt-4 group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>
            </div>

            {/* ── Theme showcase ── */}
            <div>
                <h2 className="text-sm font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                    Story Themes
                </h2>
                <div className="flex flex-wrap gap-3">
                    {[
                        { e: '🗺️', t: 'Adventure', c: 'from-orange-400 to-amber-500' },
                        { e: '🤝', t: 'Friendship', c: 'from-blue-400 to-sky-500' },
                        { e: '💛', t: 'Honesty', c: 'from-yellow-400 to-amber-400' },
                        { e: '📚', t: 'Education', c: 'from-emerald-400 to-teal-500' },
                        { e: '🌱', t: 'Kindness', c: 'from-green-400 to-emerald-500' },
                        { e: '🦄', t: 'Fantasy', c: 'from-violet-400 to-purple-500' },
                    ].map(({ e, t, c }) => (
                        <Link key={t} to="/app/create"
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl
                              bg-gradient-to-r ${c} text-white text-sm font-extrabold
                              shadow-md hover:scale-105 hover:shadow-lg transition-all duration-200`}>
                            {e} {t}
                        </Link>
                    ))}
                </div>
            </div>

            {/* ── Tip ── */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-yellow-200 dark:border-yellow-800
                      bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 p-5">
                <div className="absolute top-0 right-0 text-6xl opacity-10">💡</div>
                <p className="relative font-bold text-yellow-800 dark:text-yellow-300 text-sm">
                    💡 <strong>Pro tip:</strong> Use the <span className="bg-yellow-200 dark:bg-yellow-900/50 px-1.5 py-0.5 rounded-lg">🎲 Surprise Me</span> button
                    on the Create Story page to get random ideas instantly!
                </p>
            </div>
        </div>
    )
}
