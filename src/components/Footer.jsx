import { Heart } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="border-t border-gray-800 px-8 py-4 flex items-center justify-between text-sm text-gray-500">
            <p>© 2024 PhishGuard. All rights reserved.</p>
            <p className="flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-purple-400" /> for a safer internet
            </p>
        </footer>
    );
};