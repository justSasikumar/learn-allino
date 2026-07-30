import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function BackToKit() {
  return (
    <div className="fixed top-4 right-4 z-50">
      <Link
        to="/"
        className="flex items-center space-x-2 px-4 py-2 bg-green-800 hover:bg-green-900 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
      >
        <Home className="w-4 h-4" />
        <span>Back to Kit</span>
      </Link>
    </div>
  );
}
