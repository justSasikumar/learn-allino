import { useState, useEffect } from 'react';
import { 
  Award, 
  Target, 
  Clock,
  CheckCircle,
  BarChart3,
  Trophy
} from 'lucide-react';

function Progress() {
  const [stats, setStats] = useState({
    totalProblems: 0,
    solvedProblems: 0,
    completionPercentage: 0,
    topicProgress: {} as Record<string, { solved: number; total: number }>
  });

  useEffect(() => {
    // Load progress from localStorage
    const dsaProgress = localStorage.getItem('dsaSheetProgress');
    const companyProgress = localStorage.getItem('companyProblemsProgress');
    
    if (dsaProgress) {
      const parsedDsa = JSON.parse(dsaProgress);
      const dsaSolved = Object.values(parsedDsa).filter(Boolean).length;
      
      setStats(prev => ({
        ...prev,
        totalProblems: prev.totalProblems + 70, // Approximate DSA problems
        solvedProblems: prev.solvedProblems + dsaSolved
      }));
    }
    
    if (companyProgress) {
      const parsedCompany = JSON.parse(companyProgress);
      const companySolved = Object.values(parsedCompany).filter(Boolean).length;
      
      setStats(prev => ({
        ...prev,
        totalProblems: prev.totalProblems + 40, // Company problems
        solvedProblems: prev.solvedProblems + companySolved
      }));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Your Progress
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your interview preparation journey
          </p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalProblems}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Total Problems</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.solvedProblems}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Problems Solved</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.completionPercentage}%
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Completion Rate</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.floor((stats.totalProblems - stats.solvedProblems) / 7)}d
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Est. Days Left</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Overall Progress
            </h3>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {stats.solvedProblems} / {stats.totalProblems} problems
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-300"
              style={{ width: `${stats.completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Topic-wise Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Topic-wise Progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(stats.topicProgress).map(([topic, progress]) => (
              <div key={topic} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{topic}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {progress.solved} / {progress.total} solved
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${progress.total > 0 ? (progress.solved / progress.total) * 100 : 0}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {Math.round((progress.solved / progress.total) * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Achievements
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-gray-700 dark:text-gray-300">First Problem Solved</span>
            </div>
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-gray-700 dark:text-gray-300">10 Problems Streak</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-gray-700 dark:text-gray-300">Arrays Master</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progress;
