import { useState } from 'react';
import { 
  Bookmark, 
  ExternalLink, 
  Search
} from 'lucide-react';

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([
    {
      id: '1',
      title: 'Two Sum',
      topic: 'Arrays',
      difficulty: 'Easy',
      platform: 'LeetCode',
      link: 'https://leetcode.com/problems/two-sum/',
      addedDate: '2024-01-15'
    },
    {
      id: '2',
      title: 'Binary Search',
      topic: 'Binary Search',
      difficulty: 'Easy',
      platform: 'LeetCode',
      link: 'https://leetcode.com/problems/binary-search/',
      addedDate: '2024-01-16'
    },
    {
      id: '3',
      title: 'Kadane\'s Algorithm',
      topic: 'Arrays',
      difficulty: 'Medium',
      platform: 'LeetCode',
      link: 'https://leetcode.com/problems/maximum-subarray/',
      addedDate: '2024-01-17'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const filteredBookmarks = bookmarks.filter(bookmark => {
    const matchesSearch = bookmark.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || bookmark.topic === selectedTopic;
    const matchesDifficulty = selectedDifficulty === 'All' || bookmark.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesTopic && matchesDifficulty;
  });

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(bookmark => bookmark.id !== id));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Bookmarked Problems
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Quick access to your saved problems
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search bookmarks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Topic Filter */}
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Topics</option>
              <option value="Arrays">Arrays</option>
              <option value="Binary Search">Binary Search</option>
              <option value="Linked List">Linked List</option>
              <option value="Stack & Queue">Stack & Queue</option>
              <option value="Dynamic Programming">Dynamic Programming</option>
              <option value="Graphs">Graphs</option>
              <option value="Trees">Trees</option>
            </select>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookmarks List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredBookmarks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookmarks.map((bookmark) => (
              <div key={bookmark.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Bookmark className="w-5 h-5 text-blue-500" />
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(bookmark.difficulty)}`}>
                      {bookmark.difficulty}
                    </span>
                  </div>
                  <button
                    onClick={() => removeBookmark(bookmark.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    ×
                  </button>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {bookmark.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Topic:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{bookmark.topic}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Platform:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{bookmark.platform}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Added:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{bookmark.addedDate}</span>
                  </div>
                </div>
                
                <a
                  href={bookmark.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors justify-center"
                >
                  <span>Solve Problem</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Bookmark className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">No bookmarks found</p>
            <p className="text-gray-500 dark:text-gray-500">
              Start bookmarking problems to see them here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Bookmarks;
