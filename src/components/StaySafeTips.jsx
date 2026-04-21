import { Shield, Lock, KeyRound, Mail, ArrowRight } from 'lucide-react';

export const StaySafeTips = () => {
    const tips = [
        {
            icon: Lock,
            title: 'Check the URL',
            description: 'Always check for HTTPS and correct domain name.',
        },
        {
            icon: KeyRound,
            title: 'Look for Red Flags',
            description: 'Watch out for suspicious words and hidden links.',
        },
        {
            icon: Mail,
            title: 'Verify the Source',
            description: 'Confirm the sender through official channels.',
        },
    ];

    return (
        <div className="bg-[#1a1b2e] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-purple-400" />
                <h2 className="font-semibold">Stay Safe Tips</h2>
            </div>
            <div className="space-y-4">
                {tips.map((tip) => (
                    <div key={tip.title} className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-purple-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <tip.icon className="w-4 h-4 text-purple-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium mb-0.5">{tip.title}</h3>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                {tip.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="flex items-center gap-1 text-purple-400 text-sm mt-4 hover:text-purple-300 transition-colors">
                Learn more about phishing
                <ArrowRight className="w-4 h-4" />
            </button>
        </div>
    );
};