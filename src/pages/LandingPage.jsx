import { Link } from 'react-router-dom'
import { FiBookOpen, FiImage, FiPlay, FiArrowRight, FiStar } from 'react-icons/fi'

const FEATURES = [
    { emoji: '✨', title: 'AI Story Magic', desc: 'Just type a prompt and get a full story in seconds.', color: 'from-purple-400 to-violet-500' },
    { emoji: '🎨', title: 'Comic Strips', desc: 'Your story turns into vibrant 4-panel comic art.', color: 'from-pink-400 to-rose-500' },
    { emoji: '🎬', title: 'Story Videos', desc: 'Watch animated videos narrate your tale out loud.', color: 'from-cyan-400 to-blue-500' },
]

const TESTIMONIALS = [
    { name: 'Riya, Age 8', text: 'BrainBloom made the coolest story about my puppy! 🐶', avatar: '🧒' },
    { name: 'Arjun, Age 10', text: 'The comic it made for me was SO amazing!! ⭐⭐⭐⭐⭐', avatar: '👦' },
    { name: 'Priya, Parent', text: 'My kids absolutely love it. Educational and fun!', avatar: '👩' },
]

export default function LandingPage() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-hero-gradient dark:bg-hero-dark font-nunito">

            {/* ── Navbar ─────────────────────────────────────────────── */}
            <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-16 h-16
                      bg-white/70 dark:bg-gray-950/80 backdrop-blur-md
                      border-b border-purple-100 dark:border-gray-800">
                <div className="flex items-center gap-2 text-xl font-extrabold
                        bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    🌸 BrainBloom
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/login" className="btn-outline py-2 px-5 text-sm">Login</Link>
                    <Link to="/register" className="btn-gradient py-2 px-5 text-sm">Get Started</Link>
                </div>
            </nav>

            {/* ── Hero ───────────────────────────────────────────────── */}
            <section className="relative flex flex-col items-center justify-center text-center
                          px-6 pt-24 pb-20 overflow-hidden">
                {/* Background blobs */}
                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-300/30 dark:bg-purple-700/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-300/30 dark:bg-pink-700/15 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-200/30 rounded-full blur-3xl" />
                </div>

                {/* Floating emojis */}
                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    {[
                        { e: '📚', c: 'top-24 left-10', d: '0s' },
                        { e: '🦄', c: 'top-40 right-12', d: '1s' },
                        { e: '⭐', c: 'top-16 right-32', d: '0.5s' },
                        { e: '🌈', c: 'bottom-32 left-16', d: '2s' },
                        { e: '🎪', c: 'bottom-20 right-10', d: '1.5s' },
                    ].map(({ e, c, d }) => (
                        <span key={e} className={`absolute text-3xl lg:text-4xl animate-float hidden sm:block ${c}`}
                            style={{ animationDelay: d }}>{e}</span>
                    ))}
                </div>

                <div className="relative z-10 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                          bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300
                          text-sm font-bold mb-6 animate-fade-in">
                        ✨ AI-powered storytelling for kids
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6 animate-fade-in"
                        style={{ animationDelay: '0.1s' }}>
                        Stories that{' '}
                        <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400
                             bg-clip-text text-transparent">bloom</span>
                        {' '}with magic ✨
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed animate-fade-in"
                        style={{ animationDelay: '0.2s' }}>
                        Turn your child's imagination into <strong>AI stories</strong>,{' '}
                        <strong>comic strips</strong>, and <strong>animated videos</strong> — in seconds!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
                        style={{ animationDelay: '0.3s' }}>
                        <Link to="/register" className="btn-gradient text-base px-8 py-4 shadow-glow">
                            🚀 Start for Free <FiArrowRight />
                        </Link>
                        <Link to="/login" className="btn-outline text-base px-8 py-4">
                            Login
                        </Link>
                    </div>
                </div>

                {/* Hero illustration placeholder */}
                <div className="relative z-10 mt-16 max-w-2xl mx-auto grid grid-cols-3 gap-4 animate-fade-in"
                    style={{ animationDelay: '0.4s' }}>
                    {['📖 Story', '🎨 Comic', '🎬 Video'].map((label) => (
                        <div key={label}
                            className="card h-28 sm:h-36 flex items-center justify-center text-xl sm:text-2xl font-extrabold
                            text-gray-400 dark:text-gray-500">
                            {label}
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Features ───────────────────────────────────────────── */}
            <section className="px-6 py-20 max-w-5xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl lg:text-4xl font-extrabold mb-3">What can BrainBloom do? 🪄</h2>
                    <p className="text-gray-500 dark:text-gray-400">Three magical steps from idea to adventure!</p>
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                    {FEATURES.map((f, i) => (
                        <div key={f.title}
                            className="card card-hover text-center p-8 animate-fade-in"
                            style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${f.color}
                              flex items-center justify-center text-3xl mx-auto mb-5 shadow-md`}>
                                {f.emoji}
                            </div>
                            <h3 className="text-lg font-extrabold mb-2">{f.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Theme options ──────────────────────────────────────── */}
            <section className="px-6 py-16 bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">Choose Your Adventure Theme 🎭</h2>
                    <p className="text-purple-100 mb-8">6 themes, 4 morals, 4 languages — endless possibilities!</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['🗺️ Adventure', '🤝 Friendship', '💛 Honesty', '📚 Education', '🌱 Kindness', '🦄 Fantasy'].map((t) => (
                            <span key={t} className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-2xl text-sm font-bold">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Testimonials ────────────────────────────────────────── */}
            <section className="px-6 py-20 max-w-5xl mx-auto">
                <h2 className="text-3xl lg:text-4xl font-extrabold text-center mb-12">
                    Kids & parents love it 💜
                </h2>
                <div className="grid sm:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t, i) => (
                        <div key={t.name}
                            className="card card-hover p-6 animate-fade-in"
                            style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="flex items-center gap-1 mb-3">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <FiStar key={s} size={14} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed mb-4">
                                "{t.text}"
                            </p>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">{t.avatar}</span>
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{t.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA ─────────────────────────────────────────────────── */}
            <section className="px-6 py-20 text-center">
                <div className="max-w-2xl mx-auto card bg-gradient-to-br from-purple-600 to-pink-500 text-white border-0">
                    <h2 className="text-3xl font-extrabold mb-4">Ready to bloom? 🌸</h2>
                    <p className="text-purple-100 mb-8">Join thousands of kids creating magical stories every day.</p>
                    <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-700
                                          font-extrabold rounded-2xl hover:bg-purple-50 transition-colors shadow-lg">
                        🚀 Create Your First Story
                    </Link>
                </div>
            </section>

            {/* ── Footer ──────────────────────────────────────────────── */}
            <footer className="border-t border-purple-100 dark:border-gray-800 py-8 text-center
                         text-sm text-gray-400 dark:text-gray-500">
                Made with 💜 for kids everywhere · BrainBloom © 2025 · College Project
            </footer>
        </div>
    )
}
