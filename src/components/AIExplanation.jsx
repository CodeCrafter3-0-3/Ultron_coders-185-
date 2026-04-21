import { Sparkles, Bot } from 'lucide-react';

export const AIExplanation = () => {
    return (
        <div className="bg-[#1a1b2e] border border-gray-800 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-semibold">AI Explanation</h2>
            </div>
            <div className="bg-[#0d0e1b] rounded-xl p-5 flex items-start gap-4">
                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    This URL is potentially a phishing link. It uses insecure HTTP protocol,
                    contains suspicious keywords often used in phishing attacks ("verify-now"),
                    and has an unusual structure with multiple subdomains which is commonly
                    used to trick users.
                </p>
                <div className="w-16 h-16 bg-purple-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Bot className="w-8 h-8 text-purple-400" />
                </div>
            </div>
        </div>
    );
};