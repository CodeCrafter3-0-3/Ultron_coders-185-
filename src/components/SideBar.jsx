import { Shield, ScanLine, Clock, BarChart3, Lightbulb, Settings } from 'lucide-react';

export const Sidebar = () => {
    const menuItems = [
        { icon: ScanLine, label: 'Scanner', active: true },
        { icon: Clock, label: 'History', active: false },
        { icon: BarChart3, label: 'Statistics', active: false },
        { icon: Lightbulb, label: 'Tips', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <aside className="w-64 bg-[#0d0e1b] border-r border-gray-800 flex flex-col">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="font-bold text-lg">PhishGuard</h1>
                    <p className="text-xs text-gray-400">URL Threat Detector</p>
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.label}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${item.active
                                ? 'bg-purple-600 text-white'
                                : 'text-gray-400 hover:text-white hover:bg-gray-800'
                            }`}
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="p-4">
                <div className="bg-[#1a1b2e] rounded-2xl p-5 text-center">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <Shield className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="font-semibold mb-2">Stay Safe Online</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        PhishGuard helps you identify dangerous links and protect your data from cyber threats.
                    </p>
                </div>
            </div>
        </aside>
    );
};