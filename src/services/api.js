import axios from 'axios'

// ── Axios instance ─────────────────────────────────────────────────────────────
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    headers: { 'Content-Type': 'application/json' },
})

// ── Auth ───────────────────────────────────────────────────────────────────────
// POST /auth/register  — body: { username, email, password }
// POST /auth/login     — body: { username, email, password }  → { message, user_id }
export const registerUser = (data) => api.post('/auth/register', data)
export const loginUser = (data) => api.post('/auth/login', data)

// ── Stories ────────────────────────────────────────────────────────────────────
// POST /stories/generate  — body: { title, prompt }
// GET  /stories/          — returns list of StoryOut
export const generateStoryApi = (payload) => api.post('/stories/generate', payload)
export const getStories = () => api.get('/stories/')

// ── Comics ─────────────────────────────────────────────────────────────────────
// POST /comics/generate/{story_id}  — no body, story_id is a path param
// GET  /comics/                     — returns list of ComicOut
// GET  /comics/{story_id}           — get comic for a specific story
export const generateComicApi = (storyId) => api.post(`/comics/generate/${storyId}`)
export const generateComic = (storyId) => api.post(`/comics/generate/${storyId}`)
export const getComics = () => api.get('/comics/')
export const getComicByStory = (storyId) => api.get(`/comics/${storyId}`)

// ── Videos ─────────────────────────────────────────────────────────────────────
// POST /videos/generate/{story_id}  — no body, story_id is a path param
// GET  /videos/                     — returns list of VideoOut
// GET  /videos/{story_id}           — get video for a specific story
export const generateVideoApi = (storyId) => api.post(`/videos/generate/${storyId}`)
export const generateVideo = (storyId) => api.post(`/videos/generate/${storyId}`)
export const getVideos = () => api.get('/videos/')
export const getVideoByStory = (storyId) => api.get(`/videos/${storyId}`)

export default api
