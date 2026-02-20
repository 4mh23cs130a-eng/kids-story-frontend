import { useState } from 'react'
import { generateStory, generateComic, generateVideo } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import './DashboardPage.css'

const STEPS = { IDLE: 'idle', STORY: 'story', COMIC: 'comic', VIDEO: 'video' }

export default function DashboardPage() {
    const [prompt, setPrompt] = useState('')
    const [story, setStory] = useState(null)   // { id, content }
    const [comic, setComic] = useState(null)   // { image_base64 } or { image_url }
    const [video, setVideo] = useState(null)   // { video_url }
    const [loading, setLoading] = useState('')      // which step is loading
    const [error, setError] = useState('')

    // ── Story ──────────────────────────────────────────────────
    const handleGenerateStory = async () => {
        if (!prompt.trim()) return
        setError('')
        setStory(null)
        setComic(null)
        setVideo(null)
        setLoading(STEPS.STORY)
        try {
            const res = await generateStory(prompt)
            setStory(res.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Story generation failed.')
        } finally {
            setLoading('')
        }
    }

    // ── Comic ──────────────────────────────────────────────────
    const handleGenerateComic = async () => {
        setError('')
        setLoading(STEPS.COMIC)
        try {
            const res = await generateComic(story.id)
            setComic(res.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Comic generation failed.')
        } finally {
            setLoading('')
        }
    }

    // ── Video ──────────────────────────────────────────────────
    const handleGenerateVideo = async () => {
        setError('')
        setLoading(STEPS.VIDEO)
        try {
            const res = await generateVideo(story.id)
            setVideo(res.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Video generation failed.')
        } finally {
            setLoading('')
        }
    }

    // Comic image source – handle both base64 and URL formats
    const comicSrc = comic
        ? comic.image_url || (comic.image_base64
            ? `data:image/png;base64,${comic.image_base64}`
            : null)
        : null

    return (
        <div className="dashboard page-wrapper">
            <div className="container">
                {/* Header */}
                <div className="dash-header">
                    <h1>✨ Story Generator</h1>
                    <p>Type a story idea and let BrainBloom work its magic! 🪄</p>
                </div>

                {/* Prompt section */}
                <div className="card prompt-card">
                    <div className="form-group">
                        <label htmlFor="prompt">💡 Your Story Idea</label>
                        <textarea
                            id="prompt"
                            rows={4}
                            placeholder="e.g. A brave little rabbit who discovers a hidden rainbow forest..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            disabled={loading !== ''}
                        />
                    </div>
                    <button
                        id="btn-generate-story"
                        className="btn btn-primary"
                        onClick={handleGenerateStory}
                        disabled={loading !== '' || !prompt.trim()}
                    >
                        🪄 Generate Story
                    </button>
                </div>

                {/* Error */}
                {error && <div className="alert alert-error">{error}</div>}

                {/* Story loading */}
                {loading === STEPS.STORY && (
                    <div className="card">
                        <LoadingSpinner message="Crafting your story... 📖" />
                    </div>
                )}

                {/* Story result */}
                {story && (
                    <div className="card result-card story-result">
                        <h2 className="result-title">📖 Your Story</h2>
                        <div className="story-text">{story.content || story.story || JSON.stringify(story)}</div>

                        <div className="result-actions">
                            {!comic && loading !== STEPS.COMIC && (
                                <button
                                    id="btn-generate-comic"
                                    className="btn btn-secondary"
                                    onClick={handleGenerateComic}
                                    disabled={loading !== ''}
                                >
                                    🎨 Generate Comic
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Comic loading */}
                {loading === STEPS.COMIC && (
                    <div className="card">
                        <LoadingSpinner message="Drawing your comic panels... 🎨" />
                    </div>
                )}

                {/* Comic result */}
                {comic && comicSrc && (
                    <div className="card result-card">
                        <h2 className="result-title">🎨 Your Comic</h2>
                        <img id="comic-image" src={comicSrc} alt="Generated comic page" className="comic-img" />

                        <div className="result-actions">
                            {!video && loading !== STEPS.VIDEO && (
                                <button
                                    id="btn-generate-video"
                                    className="btn btn-secondary"
                                    onClick={handleGenerateVideo}
                                    disabled={loading !== ''}
                                >
                                    🎬 Generate Video
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Video loading */}
                {loading === STEPS.VIDEO && (
                    <div className="card">
                        <LoadingSpinner message="Creating your video... 🎬" />
                    </div>
                )}

                {/* Video result */}
                {video && video.video_url && (
                    <div className="card result-card">
                        <h2 className="result-title">🎬 Your Video</h2>
                        <video id="story-video" controls className="story-video" src={video.video_url}>
                            Your browser does not support the video tag.
                        </video>
                    </div>
                )}
            </div>
        </div>
    )
}
