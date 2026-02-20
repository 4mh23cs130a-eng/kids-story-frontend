import { useState } from 'react'
import { useStory } from '../hooks/useStory'
import LoadingSpinner from '../components/LoadingSpinner'
import ProgressBar from '../components/ProgressBar'
import { FiZap } from 'react-icons/fi'

const THEMES = ['adventure', 'friendship', 'honesty', 'education', 'kindness', 'fantasy']
const MORALS = ['honesty', 'sharing', 'respect', 'teamwork']
const LANGS = ['English', 'Kannada', 'Hindi', 'Spanish']
const HEROES = ['Leo the Lion', 'Zara the Zebra', 'Mia the Mouse', 'Finn the Fox', 'Luna the Lamb']
const PROMPTS = [
    'A brave rabbit discovers a hidden rainbow forest',
    'A little star who was afraid of the dark',
    'Two friends who find a magical map in their garden',
    'A curious elephant learns to fly',
    'A kind dragon who helps lost animals find their way home',
]

const PROGRESS_STEPS = ['Input', 'Story', 'Comic', 'Video']
const THEME_EMOJI = { adventure: '🗺️', friendship: '🤝', honesty: '💛', education: '📚', kindness: '🌱', fantasy: '🦄' }

export default function CreateStoryPage() {
    const { step, story, comic, video, loading, progress, STEPS,
        createStory, createComic, createVideo, reset } = useStory()

    const [form, setForm] = useState({
        prompt: '', theme: 'adventure', moral: 'honesty', language: 'English', hero_name: '',
    })

    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

    const handleSurpriseMe = () => {
        setForm({
            prompt: PROMPTS[Math.floor(Math.random() * PROMPTS.length)],
            theme: THEMES[Math.floor(Math.random() * THEMES.length)],
            moral: MORALS[Math.floor(Math.random() * MORALS.length)],
            language: LANGS[Math.floor(Math.random() * LANGS.length)],
            hero_name: HEROES[Math.floor(Math.random() * HEROES.length)],
        })
    }

    const comicSrc = comic
        ? (comic.image_url || (comic.image_base64 ? `data:image/png;base64,${comic.image_base64}` : null))
        : null

    const storyText = story ? (story.content || story.story || JSON.stringify(story)) : ''

    return (
        <div className="space-y-6 animate-fade-in">

            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="section-title">Create a Story ✨</h1>
                    <p className="section-sub">Fill in the details below and let the magic begin!</p>
                </div>
                {step !== STEPS.IDLE && (
                    <button onClick={reset} className="btn-outline btn-sm shrink-0">
                        🔄 New Story
                    </button>
                )}
            </div>

            {/* Progress bar */}
            {step > STEPS.IDLE && (
                <div className="card">
                    <ProgressBar value={progress} steps={PROGRESS_STEPS} />
                </div>
            )}

            {/* ── INPUT FORM ── */}
            {step === STEPS.IDLE && (
                <div className="card space-y-5">
                    {/* Surprise Me */}
                    <div className="flex items-center justify-between">
                        <h2 className="font-extrabold text-gray-700 dark:text-gray-200">Story Details</h2>
                        <button
                            onClick={handleSurpriseMe}
                            className="btn-gradient btn-sm gap-1.5 animate-bounce-slow"
                        >
                            <FiZap size={14} /> Surprise Me!
                        </button>
                    </div>

                    {/* Prompt */}
                    <div>
                        <label className="form-label">💡 Story Idea</label>
                        <textarea
                            id="story-prompt"
                            rows={3}
                            className="input-field"
                            placeholder="e.g. A brave little rabbit who discovers a hidden rainbow forest..."
                            value={form.prompt}
                            onChange={(e) => set('prompt', e.target.value)}
                        />
                    </div>

                    {/* Dropdowns row */}
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label">🎭 Theme</label>
                            <select id="story-theme" className="select-field" value={form.theme}
                                onChange={(e) => set('theme', e.target.value)}>
                                {THEMES.map((t) => (
                                    <option key={t} value={t}>{THEME_EMOJI[t] || '🎭'} {t.charAt(0).toUpperCase() + t.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label">💡 Moral</label>
                            <select id="story-moral" className="select-field" value={form.moral}
                                onChange={(e) => set('moral', e.target.value)}>
                                {MORALS.map((m) => (
                                    <option key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label">🌍 Language</label>
                            <select id="story-language" className="select-field" value={form.language}
                                onChange={(e) => set('language', e.target.value)}>
                                {LANGS.map((l) => <option key={l} value={l}>{l}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Hero name */}
                    <div>
                        <label className="form-label">🦸 Hero Name</label>
                        <input
                            id="hero-name"
                            type="text"
                            className="input-field"
                            placeholder="e.g. Leo the Lion"
                            value={form.hero_name}
                            onChange={(e) => set('hero_name', e.target.value)}
                            maxLength={40}
                        />
                    </div>

                    {/* Generate button */}
                    <button
                        id="btn-generate-story"
                        onClick={() => createStory(form)}
                        disabled={loading || !form.prompt.trim()}
                        className="btn-gradient w-full justify-center py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? '⏳ Generating...' : '🪄 Generate Story'}
                    </button>
                </div>
            )}

            {/* ── STORY LOADING ── */}
            {loading && step === STEPS.IDLE && (
                <div className="card">
                    <LoadingSpinner message="Crafting your magical story... 📖" />
                </div>
            )}

            {/* ── STORY RESULT ── */}
            {step >= STEPS.STORY && (
                <div className="card space-y-4 animate-fade-in">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">📖</span>
                        <h2 className="text-xl font-extrabold">Your Story</h2>
                        <div className="flex gap-2 ml-auto">
                            {form.theme && <span className="badge-purple">{THEME_EMOJI[form.theme]} {form.theme}</span>}
                            {form.language !== 'English' && <span className="badge-green">🌍 {form.language}</span>}
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700/50 dark:to-gray-800/50
                          rounded-2xl p-5 border-l-4 border-purple-400 text-sm leading-8 text-gray-700 dark:text-gray-200
                          whitespace-pre-wrap max-h-80 overflow-y-auto">
                        {storyText}
                    </div>

                    {/* Generate Comic */}
                    {step === STEPS.STORY && (
                        <button
                            id="btn-generate-comic"
                            onClick={() => createComic(story.id)}
                            disabled={loading}
                            className="btn-green w-full justify-center py-3.5 disabled:opacity-50"
                        >
                            {loading ? '⏳ Drawing...' : '🎨 Generate Comic'}
                        </button>
                    )}
                </div>
            )}

            {/* ── COMIC LOADING ── */}
            {loading && step === STEPS.STORY && (
                <div className="card"><LoadingSpinner message="Drawing your comic panels... 🎨" /></div>
            )}

            {/* ── COMIC RESULT ── */}
            {step >= STEPS.COMIC && comicSrc && (
                <div className="card space-y-4 animate-fade-in">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🎨</span>
                        <h2 className="text-xl font-extrabold">Your Comic</h2>
                    </div>
                    <img id="comic-image" src={comicSrc} alt="Comic" className="w-full rounded-2xl border border-purple-100 dark:border-gray-700" />
                    <a href={comicSrc} download="brainbloom-comic.png" className="btn-green btn-sm justify-center w-full">
                        ⬇️ Download Comic
                    </a>

                    {step === STEPS.COMIC && (
                        <button
                            id="btn-generate-video"
                            onClick={() => createVideo(story.id)}
                            disabled={loading}
                            className="btn-gradient w-full justify-center py-3.5 disabled:opacity-50"
                        >
                            {loading ? '⏳ Creating...' : '🎬 Generate Video'}
                        </button>
                    )}
                </div>
            )}

            {/* ── VIDEO LOADING ── */}
            {loading && step === STEPS.COMIC && (
                <div className="card"><LoadingSpinner message="Creating your video... 🎬" /></div>
            )}

            {/* ── VIDEO RESULT ── */}
            {step === STEPS.DONE && video?.video_url && (
                <div className="card space-y-4 animate-fade-in">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🎬</span>
                        <h2 className="text-xl font-extrabold">Your Video</h2>
                    </div>
                    <video id="story-video" controls src={video.video_url}
                        className="w-full rounded-2xl bg-black" />
                    <a href={video.video_url} download="brainbloom-video.mp4" className="btn-gradient btn-sm justify-center w-full">
                        ⬇️ Download Video
                    </a>

                    {/* Completion message */}
                    <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20
                          border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 text-center">
                        <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                            🎉 Your story adventure is complete!
                        </p>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
                            Head to <strong>History</strong> to find it anytime.
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}
