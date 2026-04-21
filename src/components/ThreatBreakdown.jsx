import { Lock, AlertTriangle, Globe, Link, Info } from 'lucide-react';

export const ThreatBreakdown = () => {
    const threats = [
        {
            icon: Lock,
            title: 'No HTTPS',
            description: 'The link uses HTTP instead of HTTPS.',
            color: 'text-red-400',
            bgColor: 'bg-red-600/10',
            iconColor: 'text-red-500',
        },
        {
            icon: AlertTriangle,
            title: 'Suspicious Keywords',
            description: 'Contains suspicious words like "verify-now".',
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-600/10',
            iconColor: 'text-yellow-500',
        },
        {
            icon: Globe,
            title: 'Too Many Subdomains',
            description: 'The link has multiple subdomains.',
            color: 'text-blue-400',
            bgColor: 'bg-blue-600/10',
            iconColor: 'text-blue-500',
        },
        {
            icon: Link,
            title: 'URL Shortener',
            description: 'The link might be masked or shortened.',
            color: 'text-cyan-400',
            bgColor: 'bg-cyan-600/10',
            iconColor: 'text-cyan-500',
        },
    ];

    return (
        <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Threat Breakdown</h2>
            <div className="grid grid-cols-4 gap-4">
                {threats.map((threat) => (
                    <div
                        key={threat.title}
                        className="bg-[#1a1b2e] border border-gray-800 rounded-xl p-4"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className={`w-10 h-10 ${threat.bgColor} rounded-lg flex items-center justify-center`}>
                                <threat.icon className={`w-5 h-5 ${threat.iconColor}`} />
                            </div>
                            <Info className="w-4 h-4 text-gray-500" />
                        </div>
                        <h3 className={`font-semibold text-sm mb-1 ${threat.color}`}>
                            {threat.title}
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            {threat.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};