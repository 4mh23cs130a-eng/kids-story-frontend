import { FiCode, FiDatabase, FiZap, FiStar } from 'react-icons/fi'

const STACK = [
    { icon: '⚛️', name: 'React 18', desc: 'Component-based UI' },
    { icon: '⚡', name: 'Vite', desc: 'Lightning fast build tool' },
    { icon: '💨', name: 'Tailwind CSS', desc: 'Utility-first styling' },
    { icon: '🔗', name: 'React Router v6', desc: 'Client-side routing' },
    { icon: '🌐', name: 'Axios', desc: 'HTTP API client' },
    { icon: '🐍', name: 'FastAPI', desc: 'Python backend (REST API)' },
]

const FEATURES = [
    '✨ AI-powered story generation',
    '🎨 Automatic comic strip creation',
    '🎬 Story-to-video conversion',
    '🌍 Multi-language support',
    '🌙 Dark mode',
    '🎲 Surprise Me random generator',
    '📄 PDF export',
    '⭐ Story ratings & favourites',
    '🔒 Parental safe mode',
    '🔔 Toast notifications',
    '🎉 Confetti celebrations!',
]

export default function AboutPage() {
    return (
        <div className="space-y-8 animate-fade-in max-w-3xl">

            {/* Hero */}
            <div className="card bg-gradient-to-br from-purple-600 to-pink-500 text-white border-0 text-center py-12">
                <span className="text-6xl block mb-4">🌸</span>
                <h1 className="text-3xl font-black mb-2">BrainBloom</h1>
                <p className="text-purple-100 text-lg">AI stories, comics & videos for kids</p>
                <p className="text-purple-200 text-sm mt-2">A college project by a passionate developer</p>
            </div>

            {/* About */}
            <div className="card space-y-3">
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <FiZap className="text-purple-500" /> About the Project
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    BrainBloom is an AI-powered storytelling platform designed for children.
                    It takes a simple text prompt along with a theme, moral, and hero name —
                    then generates a complete short story, converts it to a 4-panel comic strip,
                    and creates a narrated video, all powered by AI.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    The goal is to make learning fun, encourage creativity, and help kids
                    explore values like honesty, kindness, and teamwork through engaging stories.
                </p>
            </div>

            {/* Features */}
            <div className="card space-y-4">
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <FiStar className="text-yellow-500" /> Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-2">
                    {FEATURES.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300
                                    bg-purple-50 dark:bg-gray-700/40 px-3 py-2 rounded-xl">
                            {f}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech stack */}
            <div className="card space-y-4">
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <FiCode className="text-purple-500" /> Tech Stack
                </h2>
                <div className="grid sm:grid-cols-3 gap-3">
                    {STACK.map((t) => (
                        <div key={t.name}
                            className="bg-purple-50 dark:bg-gray-700/40 rounded-2xl p-4 text-center">
                            <span className="text-2xl block mb-1">{t.icon}</span>
                            <p className="font-extrabold text-sm text-gray-800 dark:text-gray-100">{t.name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{t.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer note */}
            <div className="card bg-gradient-to-r from-yellow-50 to-orange-50
                      dark:from-yellow-900/20 dark:to-orange-900/20
                      border border-yellow-200 dark:border-yellow-800 text-center">
                <p className="text-yellow-800 dark:text-yellow-300 font-bold">
                    🎓 Built as a college project · Made with 💜 and lots of ☕
                </p>
            </div>
        </div>
    )
}
