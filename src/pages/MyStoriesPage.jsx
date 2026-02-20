import { useState, useEffect } from 'react'
import { getStories, getComics, getVideos } from '../services/api'
import StoryCard from '../components/StoryCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './MyStoriesPage.css'

export default function MyStoriesPage() {
    const [stories, setStories] = useState([])
    const [comics, setComics] = useState([])
    const [videos, setVideos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchAll()
    }, [])

    const fetchAll = async () => {
        setLoading(true)
        setError('')
        try {
            const [storiesRes, comicsRes, videosRes] = await Promise.all([
                getStories(),
                getComics(),
                getVideos(),
            ])
            setStories(storiesRes.data || [])
            setComics(comicsRes.data || [])
            setVideos(videosRes.data || [])
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to load your stories.')
        } finally {
            setLoading(false)
        }
    }

    // Match comics and videos to their stories by story_id
    const getComicForStory = (storyId) =>
        comics.find((c) => c.story_id === storyId) || null

    const getVideoForStory = (storyId) =>
        videos.find((v) => v.story_id === storyId) || null

    return (
        <div className="my-stories page-wrapper">
            <div className="container">
                <div className="ms-header">
                    <h1>📚 My Stories</h1>
                    <p>All the magical tales you've created so far!</p>
                </div>

                {loading && <LoadingSpinner message="Loading your stories..." />}
                {error && <div className="alert alert-error">{error}</div>}

                {!loading && stories.length === 0 && !error && (
                    <div className="ms-empty card">
                        <span className="ms-empty-icon">📭</span>
                        <h3>No stories yet!</h3>
                        <p>Head to the Dashboard and create your first story.</p>
                    </div>
                )}

                <div className="ms-grid">
                    {stories.map((story) => (
                        <StoryCard
                            key={story.id}
                            story={story}
                            comic={getComicForStory(story.id)}
                            video={getVideoForStory(story.id)}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
