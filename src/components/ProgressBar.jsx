export default function ProgressBar({ value = 0, steps = [] }) {
    return (
        <div className="space-y-3">
            {/* Bar */}
            <div className="h-2.5 bg-purple-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full
                     transition-all duration-700 ease-in-out"
                    style={{ width: `${value}%` }}
                />
            </div>

            {/* Step labels */}
            {steps.length > 0 && (
                <div className="flex justify-between">
                    {steps.map((label, i) => {
                        const threshold = ((i + 1) / steps.length) * 100
                        const active = value >= threshold
                        const current = value >= (i / steps.length) * 100 && !active
                        return (
                            <div key={label} className="flex flex-col items-center gap-1">
                                <div className={`w-2.5 h-2.5 rounded-full border-2 transition-colors duration-500
                  ${active ? 'bg-purple-500 border-purple-500' :
                                        current ? 'bg-white border-purple-500 shadow-glow-sm' :
                                            'bg-gray-200 dark:bg-gray-600 border-gray-300 dark:border-gray-600'}`}
                                />
                                <span className={`text-[10px] font-bold transition-colors ${active || current ? 'text-purple-600 dark:text-purple-300' : 'text-gray-400'
                                    }`}>
                                    {label}
                                </span>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
