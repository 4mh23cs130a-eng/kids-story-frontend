import { useState, useEffect } from 'react'
import { getStories, getComics, getVideos, generateComic, generateVideo } from '../services/api'
import StoryCard from '../components/StoryCard'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { FiSearch, FiAlertTriangle } from 'react-icons/fi'

export default function HistoryPage() {
    const [stories, setStories] = useState([])
    const [comics, setComics] = useState([])
    const [videos, setVideos] = useState([])
    const [loading, setLoading] = useState(true)
    const [safeMode, setSafeMode] = useState(false)
    const [search, setSearch] = useState('')

    useEffect(() => { fetchAll() }, [])

    const fetchAll = async () => {
        setLoading(true)
        try {
            const [sr, cr, vr] = await Promise.all([getStories(), getComics(), getVideos()])
            setStories(sr.data || [])
            setComics(cr.data || [])
            setVideos(vr.data || [])
        } catch (err) {
            toast.error('Failed to load stories')
        } finally {
            setLoading(false)
        }
    }

    const getComic = (storyId) => comics.find((c) => c.story_id === storyId) || null
    const getVideo = (storyId) => videos.find((v) => v.story_id === storyId) || null

    const handleRegenComic = async (storyId) => {
        toast.loading('Regenerating comic...', { id: `comic-${storyId}` })
        try {
            const res = await generateComic(storyId)
            setComics((prev) => {
                const filtered = prev.filter((c) => c.story_id !== storyId)
                return [...filtered, res.data]
            })
            toast.success('🎨 Comic regenerated!', { id: `comic-${storyId}` })
        } catch (err) {
            toast.error('Failed to regenerate', { id: `comic-${storyId}` })
        }
    }

    const handleRegenVideo = async (storyId) => {
        toast.loading('Regenerating video...', { id: `video-${storyId}` })
        try {
            const res = await generateVideo(storyId)
            setVideos((prev) => {
                const filtered = prev.filter((v) => v.story_id !== storyId)
                return [...filtered, res.data]
            })
            toast.success('🎬 Video regenerated!', { id: `video-${storyId}` })
        } catch (err) {
            toast.error('Failed to regenerate', { id: `video-${storyId}` })
        }
    }

    const filtered = stories.filter((s) => {
        const text = `${s.content || ''} ${s.hero_name || ''} ${s.theme || ''}`.toLowerCase()
        return text.includes(search.toLowerCase())
    })

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div>
                    <h1 className="section-title">📚 My Stories</h1>
                    <p className="section-sub">All your magical adventures in one place</p>
                </div>

                {/* Parental safe mode */}
                <button
                    onClick={() => { setSafeMode(!safeMode); toast(safeMode ? 'Safe mode off' : '🔒 Safe mode ON') }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold border-2 transition-colors
                      ${safeMode
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-600 dark:text-emerald-300'
                            : 'border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400 hover:border-emerald-300'}`}
                >
                    🔒 Safe Mode {safeMode ? 'ON' : 'OFF'}
                </button>
            </div>

            {/* Safe mode banner */}
            {safeMode && (
                <div className="card bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 py-3">
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                        <FiAlertTriangle size={15} /> Parental Safe Mode is active
                    </p>
                </div>
            )}

            {/* Search */}
            <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    className="input-field pl-11"
                    placeholder="Search stories by hero, theme, content..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Stories grid */}
            {loading ? (
                <LoadingSpinner message="Loading your stories..." />
            ) : filtered.length === 0 ? (
                <div className="card text-center py-16">
                    <span className="text-6xl block mb-4">{search ? '🔍' : '📭'}</span>
                    <h3 className="text-xl font-extrabold text-gray-600 dark:text-gray-300 mb-2">
                        {search ? 'No stories match your search' : 'No stories yet!'}
                    </h3>
                    <p className="text-gray-400">
                        {search ? 'Try a different search term.' : 'Head to Create Story to make your first one.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    <p className="text-sm text-gray-400 font-bold">
                        {filtered.length} {filtered.length === 1 ? 'story' : 'stories'} found
                    </p>
                    {filtered.map((story) => (
                        <StoryCard
                            key={story.id}
                            story={story}
                            comic={getComic(story.id)}
                            video={getVideo(story.id)}
                            onRegenComic={handleRegenComic}
                            onRegenVideo={handleRegenVideo}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
