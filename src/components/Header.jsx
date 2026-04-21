import { Moon, User } from 'lucide-react';

export const Header = () => {
    return (
        <header className="flex items-center justify-end px-8 py-4 gap-4">
            <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <Moon className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white">
                <User className="w-5 h-5" />
            </button>
        </header>
    );
};