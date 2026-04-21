import { Clock, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';

export const ScanHistory = () => {
    const history = [
        {
            domain: 'secure-update-account.com',
            status: 'Danger',
            score: '85/100',
            time: '2 min ago',
            icon: AlertTriangle,
            color: 'text-red-400',
            bgColor: 'bg-red-600/10',
            statusColor: 'text-red-400',
        },
        {
            domain: 'free-gift-card.net',
            status: 'Suspicious',
            score: '60/100',
            time: '1 hour ago',
            icon: AlertTriangle,
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-600/10',
            statusColor: 'text-yellow-400',
        },
        {
            domain: 'google.com',
            status: 'Safe',
            score: '10/100',
            time: '3 hours ago',
            icon: ShieldCheck,
            color: 'text-green-400',
            bgColor: 'bg-green-600/10',
            statusColor: 'text-green-400',
        },
        {
            domain: 'bit.ly/abc123',
            status: 'Suspicious',
            score: '55/100',
            time: '5 hours ago',
            icon: AlertTriangle,
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-600/10',
            statusColor: 'text-yellow-400',
        },
        {
            domain: 'microsoft.com',
            status: 'Safe',
            score: '5/100',
            time: '1 day ago',
            icon: ShieldCheck,
            color: 'text-green-400',
            bgColor: 'bg-green-600/10',
            statusColor: 'text-green-400',
        },
    ];

    return (
        <div className="bg-[#1a1b2e] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-purple-400" />
                <h2 className="font-semibold">Scan History</h2>
            </div>
            <div className="space-y-3">
                {history.map((item) => (
                    <div key={item.domain} className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${item.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                            <item.icon className={`w-4 h-4 ${item.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.domain}</p>
                            <p className="text-xs">
                                <span className={item.statusColor}>{item.status}</span>
                                <span className="text-gray-500"> • {item.score}</span>
                            </p>
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0">{item.time}</span>
                    </div>
                ))}
            </div>
            <button className="flex items-center gap-1 text-purple-400 text-sm mt-4 hover:text-purple-300 transition-colors">
                View all history
                <ArrowRight className="w-4 h-4" />
            </button>
        </div>
    );
};