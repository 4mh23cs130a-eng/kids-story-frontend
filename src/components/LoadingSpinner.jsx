export default function LoadingSpinner({ message = 'Loading...' }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-10">
            <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-purple-200 dark:border-purple-900" />
                <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-transparent
                        border-b-transparent border-l-transparent animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-t-pink-400 border-r-transparent
                        border-b-transparent border-l-transparent animate-spin"
                    style={{ animationDirection: 'reverse', animationDuration: '0.7s' }} />
            </div>
            <p className="text-sm font-bold text-gray-400 dark:text-gray-500 animate-pulse">{message}</p>
        </div>
    )
}
