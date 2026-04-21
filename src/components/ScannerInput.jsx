import { Link2, X, Search, Shield } from 'lucide-react';

export const ScannerInput = ({ url, setUrl, onScan }) => {
    return (
        <div className="mb-6">
            <div className="flex gap-4 mb-3">
                <div className="flex-1 relative">
                    <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full bg-[#1a1b2e] border border-gray-700 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    {url && (
                        <button
                            onClick={() => setUrl('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>
                <button
                    onClick={onScan}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3.5 rounded-xl font-medium flex items-center gap-2 transition-colors"
                >
                    <Search className="w-5 h-5" />
                    Scan Now
                </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
                <Shield className="w-4 h-4" />
                <span>We never store your data or share with anyone.</span>
            </div>
        </div>
    );
};