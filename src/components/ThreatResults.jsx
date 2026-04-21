import { AlertTriangle, HelpCircle } from 'lucide-react';

export const ThreatResult = () => {
    return (
        <div className="bg-[#1a0a0a] border border-red-900/30 rounded-2xl p-6 mb-6 relative overflow-hidden">
            <div className="flex items-center gap-8">
                <div className="relative">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="#2a1a1a"
                            strokeWidth="8"
                        />
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={`${(85 / 100) * 264} 264`}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-white">85</span>
                        <span className="text-sm text-gray-400">/100</span>
                    </div>
                </div>

                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        DANGER
                    </div>
                    <h2 className="text-2xl font-bold mb-2">This link is unsafe!</h2>
                    <p className="text-gray-400 mb-4">
                        This URL has strong indicators of phishing activity.
                        <br />
                        We recommend you do not visit this link.
                    </p>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                        How did we get this score?
                        <HelpCircle className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center justify-center">
                    <div className="relative">
                        <div className="w-24 h-24 bg-red-600/20 rounded-2xl flex items-center justify-center">
                            <AlertTriangle className="w-12 h-12 text-red-500" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
                        <div className="absolute top-2 -right-2 w-2 h-2 bg-red-400 rounded-full" />
                        <div className="absolute -bottom-1 left-4 w-2 h-2 bg-red-400 rounded-full" />
                    </div>
                </div>
            </div>
        </div>
    );
};