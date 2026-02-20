import { useState } from 'react'
import { FiHeart, FiStar, FiShare2, FiDownload, FiRefreshCw } from 'react-icons/fi'
import toast from 'react-hot-toast'
import jsPDF from 'jspdf'

export default function StoryCard({ story, comic, video, onRegenComic, onRegenVideo }) {
    const [fav, setFav] = useState(false)
    const [rating, setRating] = useState(0)
    const [hoverR, setHoverR] = useState(0)
    const [expanded, setExpanded] = useState(false)

    const comicSrc = comic
        ? (comic.image_url || (comic.image_base64 ? `data:image/png;base64,${comic.image_base64}` : null))
        : null

    const handleShare = async () => {
        const text = `Check out my BrainBloom story! 🌸\n\n${story.content?.slice(0, 120)}...`
        if (navigator.share) {
            await navigator.share({ title: 'BrainBloom Story', text })
        } else {
            await navigator.clipboard.writeText(text)
            toast.success('Story link copied! 📋')
        }
    }

    const handleDownloadPDF = async () => {
        const doc = new jsPDF()
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(18)
        doc.setTextColor(138, 111, 240)
        doc.text('🌸 BrainBloom Story', 14, 20)
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(12)
        doc.setTextColor(60, 60, 60)
        const content = story.content || story.story || ''
        const lines = doc.splitTextToSize(content, 180)
        doc.text(lines, 14, 34)
        doc.save('brainbloom-story.pdf')
        toast.success('PDF downloaded! 📄')
    }

    const handleDownloadComic = () => {
        if (!comicSrc) return
        const a = document.createElement('a')
        a.href = comicSrc
        a.download = 'brainbloom-comic.png'
        a.click()
        toast.success('Comic downloaded! 🎨')
    }

    const storyText = story.content || story.story || ''

    return (
        <div className="card card-hover animate-fade-in">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400
                          flex items-center justify-center text-xl shrink-0">
                        📖
                    </div>
                    <div>
                        {story.hero_name && (
                            <span className="badge-purple mb-1 text-[11px]">
                                🦸 {story.hero_name}
                            </span>
                        )}
                        <div className="flex gap-1.5 flex-wrap">
                            {story.theme && <span className="badge-pink">🎭 {story.theme}</span>}
                            {story.moral && <span className="badge-green">💡 {story.moral}</span>}
                        </div>
                    </div>
                </div>

                {/* Fav */}
                <button
                    onClick={() => { setFav(!fav); toast(fav ? 'Removed from favourites' : '❤️ Added to favourites!') }}
                    className={`p-2 rounded-xl transition-colors ${fav ? 'text-pink-500 bg-pink-50 dark:bg-pink-900/20' : 'text-gray-300 hover:text-pink-400'}`}
                >
                    <FiHeart size={18} className={fav ? 'fill-current' : ''} />
                </button>
            </div>

            {/* Story text */}
            <div className={`relative text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4
                       bg-purple-50/60 dark:bg-gray-700/40 p-4 rounded-2xl
                       border-l-4 border-purple-400 ${!expanded ? 'line-clamp-4' : ''}`}>
                {storyText}
                {!expanded && storyText.length > 200 && (
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-purple-50/90 to-transparent rounded-b-2xl" />
                )}
            </div>
            {storyText.length > 200 && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-xs font-bold text-purple-500 hover:text-purple-700 mb-4"
                >
                    {expanded ? '▲ Show less' : '▼ Read more'}
                </button>
            )}

            {/* Comic */}
            {comicSrc && (
                <div className="mb-4">
                    <p className="text-xs font-extrabold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                        🎨 Comic Panel
                    </p>
                    <img src={comicSrc} alt="Comic" className="w-full rounded-2xl border border-purple-100 dark:border-gray-700" />
                </div>
            )}

            {/* Video */}
            {video?.video_url && (
                <div className="mb-4">
                    <p className="text-xs font-extrabold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                        🎬 Video
                    </p>
                    <video controls src={video.video_url} className="w-full rounded-2xl bg-black" />
                </div>
            )}

            {/* Rating */}
            <div className="flex items-center gap-1 mb-4">
                <span className="text-xs font-bold text-gray-400 mr-1">Rate:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                    <button
                        key={n}
                        onMouseEnter={() => setHoverR(n)}
                        onMouseLeave={() => setHoverR(0)}
                        onClick={() => { setRating(n); toast.success(`Rated ${n} ⭐`) }}
                        className="transition-transform hover:scale-125"
                    >
                        <FiStar
                            size={16}
                            className={`transition-colors ${n <= (hoverR || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                    </button>
                ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2">
                <button onClick={handleDownloadPDF} className="btn-gradient btn-sm gap-1">
                    <FiDownload size={13} /> PDF
                </button>
                {comicSrc && (
                    <button onClick={handleDownloadComic} className="btn-green btn-sm gap-1">
                        <FiDownload size={13} /> Comic
                    </button>
                )}
                <button onClick={handleShare} className="btn-outline btn-sm">
                    <FiShare2 size={13} /> Share
                </button>
                {story.id && onRegenComic && (
                    <button onClick={() => onRegenComic(story.id)} className="btn-outline btn-sm">
                        <FiRefreshCw size={13} /> Comic
                    </button>
                )}
                {story.id && onRegenVideo && (
                    <button onClick={() => onRegenVideo(story.id)} className="btn-outline btn-sm">
                        <FiRefreshCw size={13} /> Video
                    </button>
                )}
            </div>
        </div>
    )
}
