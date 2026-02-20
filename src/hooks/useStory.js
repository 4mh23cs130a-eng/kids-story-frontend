import { useState } from 'react'
import { generateStoryApi, generateComicApi, generateVideoApi } from '../services/api'
import toast from 'react-hot-toast'
import confetti from 'canvas-confetti'

export const STEPS = {
    IDLE: 0,
    STORY: 1,
    COMIC: 2,
    DONE: 3,
}

export function useStory() {
    const [step, setStep] = useState(STEPS.IDLE)
    const [story, setStory] = useState(null)
    const [comic, setComic] = useState(null)
    const [video, setVideo] = useState(null)
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    const fireConfetti = () => {
        confetti({
            particleCount: 150, spread: 70, origin: { y: 0.6 },
            colors: ['#a78bfa', '#f472b6', '#60a5fa', '#34d399', '#fbbf24']
        })
    }

    // Step 1 — Generate Story
    // Backend: POST /stories/generate  body: { title, prompt }
    const createStory = async (formData) => {
        const { prompt, theme = 'adventure', moral = 'honesty', language = 'English', hero_name = '' } = formData
        if (!prompt.trim()) { toast.error('Please enter a story idea!'); return }

        setLoading(true)
        setProgress(20)
        toast.loading('✨ Writing your story...', { id: 'story-toast' })

        try {
            // Build a rich prompt that includes theme/moral/language/hero into the prompt string
            // since the backend only accepts { title, prompt }
            const enrichedPrompt = [
                hero_name ? `The hero is ${hero_name}.` : '',
                `Theme: ${theme}. Moral: ${moral}. Language: ${language}.`,
                `Story idea: ${prompt}`,
                'Write a short, engaging children\'s story in 3-4 paragraphs.',
            ].filter(Boolean).join(' ')

            const titleText = hero_name
                ? `${hero_name}'s ${theme.charAt(0).toUpperCase() + theme.slice(1)} Story`
                : `A ${theme.charAt(0).toUpperCase() + theme.slice(1)} Story`

            const res = await generateStoryApi({ title: titleText, prompt: enrichedPrompt })
            const storyData = res.data
            setStory(storyData)
            setStep(STEPS.STORY)
            setProgress(40)
            fireConfetti()
            toast.success('📖 Story created!', { id: 'story-toast' })
        } catch (err) {
            const detail = err.response?.data?.detail || 'Story generation failed'
            toast.error(String(detail).slice(0, 100), { id: 'story-toast' })
            setProgress(0)
        } finally {
            setLoading(false)
        }
    }

    // Step 2 — Generate Comic  (POST /comics/generate/{story_id})
    const createComic = async (storyId) => {
        if (!storyId) { toast.error('Story ID missing'); return }
        setLoading(true)
        setProgress(60)
        toast.loading('🎨 Drawing your comic...', { id: 'comic-toast' })

        try {
            const res = await generateComicApi(storyId)
            setComic(res.data)
            setStep(STEPS.COMIC)
            setProgress(75)
            toast.success('🎨 Comic ready!', { id: 'comic-toast' })
        } catch (err) {
            const detail = err.response?.data?.detail || 'Comic generation failed'
            toast.error(String(detail).slice(0, 100), { id: 'comic-toast' })
            setProgress(40)
        } finally {
            setLoading(false)
        }
    }

    // Step 3 — Generate Video  (POST /videos/generate/{story_id})
    const createVideo = async (storyId) => {
        if (!storyId) { toast.error('Story ID missing'); return }
        setLoading(true)
        setProgress(90)
        toast.loading('🎬 Creating your video...', { id: 'video-toast' })

        try {
            const res = await generateVideoApi(storyId)
            setVideo(res.data)
            setStep(STEPS.DONE)
            setProgress(100)
            fireConfetti()
            toast.success('🎬 Video ready!', { id: 'video-toast' })
        } catch (err) {
            const detail = err.response?.data?.detail || 'Video generation failed'
            toast.error(String(detail).slice(0, 100), { id: 'video-toast' })
            setProgress(75)
        } finally {
            setLoading(false)
        }
    }

    const reset = () => {
        setStep(STEPS.IDLE)
        setStory(null)
        setComic(null)
        setVideo(null)
        setLoading(false)
        setProgress(0)
    }

    return { step, story, comic, video, loading, progress, STEPS, createStory, createComic, createVideo, reset }
}
