import { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Check, 
  ExternalLink
} from 'lucide-react';

const companyList = [
  'Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 
  'Uber', 'Adobe', 'Apple', 'Bloomberg', 'Goldman Sachs', 
  'PayPal', 'Flipkart'
];

const topics = [
  'Basics', 'Arrays', 'Binary Search', 'Linked List', 'Stack & Queue',
  'Recursion & Backtracking', 'Bit Manipulation', 'Sliding Window', 'Heap',
  'Greedy', 'Binary Trees', 'Binary Search Trees', 'Graphs', 
  'Dynamic Programming', 'Tries', 'Strings'
];

// Premium + Company Specific Problems dataset
const companyProblems = [
  {
    id: 'cp1',
    name: 'Bitwise OR of Adjacent Elements',
    topic: 'Bit Manipulation',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/bitwise-or-of-adjacent-elements/',
    completed: false
  },
  {
    id: 'cp2',
    name: 'The Number of Ways to Make the Sum',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/the-number-of-ways-to-make-the-sum/',
    completed: false
  },
  {
    id: 'cp3',
    name: 'Expression Add Operators',
    topic: 'Strings',
    difficulty: 'Hard',
    platform: 'LeetCode',
    companyTags: ['Google', 'Facebook'],
    practiceLink: 'https://leetcode.com/problems/expression-add-operators/',
    completed: false
  },
  {
    id: 'cp4',
    name: 'Word Break',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    platform: 'LeetCode',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://leetcode.com/problems/word-break/',
    completed: false
  },
  {
    id: 'cp5',
    name: '3Sum Smaller',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/3sum-smaller/',
    completed: false
  },
  {
    id: 'cp6',
    name: '4 Keys Keyboard',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/4-keys-keyboard/',
    completed: false
  },
  {
    id: 'cp7',
    name: 'Add Two Fractions',
    topic: 'Math',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/add-two-fractions/',
    completed: false
  },
  {
    id: 'cp8',
    name: 'Add Two Polynomials Represented as Linked Lists',
    topic: 'Linked List',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Microsoft', 'Amazon'],
    practiceLink: 'https://takeuforward.org/add-two-polynomials-represented-as-linked-lists/',
    completed: false
  },
  {
    id: 'cp9',
    name: 'All Paths from Source Lead to Destination',
    topic: 'Graphs',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/all-paths-from-source-lead-to-destination/',
    completed: false
  },
  {
    id: 'cp10',
    name: 'Alt and Tab Simulation',
    topic: 'Stack & Queue',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Microsoft'],
    practiceLink: 'https://takeuforward.org/alt-and-tab-simulation/',
    completed: false
  },
  {
    id: 'cp11',
    name: 'Amount of New Area Painted Each Day',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/amount-of-new-area-painted-each-day/',
    completed: false
  },
  {
    id: 'cp12',
    name: 'Analyze User Website Visit Pattern',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Facebook'],
    practiceLink: 'https://takeuforward.org/analyze-user-website-visit-pattern/',
    completed: false
  },
  {
    id: 'cp13',
    name: 'Android Unlock Patterns',
    topic: 'Backtracking',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/android-unlock-patterns/',
    completed: false
  },
  {
    id: 'cp14',
    name: 'Armstrong Number',
    topic: 'Math',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/armstrong-number/',
    completed: false
  },
  {
    id: 'cp15',
    name: 'Array Transformation',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/array-transformation/',
    completed: false
  },
  {
    id: 'cp16',
    name: 'Array Upper Bound',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/array-upper-bound/',
    completed: false
  },
  {
    id: 'cp17',
    name: 'Maximum Consecutive Good Numbers',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/maximum-consecutive-good-numbers/',
    completed: false
  },
  {
    id: 'cp18',
    name: 'Number of Jumps',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/number-of-jumps/',
    completed: false
  },
  {
    id: 'cp19',
    name: 'Set difference of two arrays',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Microsoft', 'Amazon'],
    practiceLink: 'https://takeuforward.org/set-difference-of-two-arrays/',
    completed: false
  },
  {
    id: 'cp20',
    name: 'Count Inversions',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/count-inversions/',
    completed: false
  },
  {
    id: 'cp21',
    name: 'Find the repeating and missing number',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/find-the-repeating-and-missing-number/',
    completed: false
  },
  {
    id: 'cp22',
    name: 'Majority Element-I',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/majority-element-i/',
    completed: false
  },
  {
    id: 'cp23',
    name: 'Majority Element-II',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/majority-element-ii/',
    completed: false
  },
  {
    id: 'cp24',
    name: 'Maximum Product Subarray in an Array',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/maximum-product-subarray-in-an-array/',
    completed: false
  },
  {
    id: 'cp25',
    name: 'Merge two sorted arrays without extra space',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/merge-two-sorted-arrays-without-extra-space/',
    completed: false
  },
  {
    id: 'cp26',
    name: 'Reverse Pairs',
    topic: 'Arrays',
    difficulty: 'Hard',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/reverse-pairs/',
    completed: false
  },
  {
    id: 'cp27',
    name: '3 Sum',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'LeetCode',
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    practiceLink: 'https://leetcode.com/problems/3sum/',
    completed: false
  },
  {
    id: 'cp28',
    name: '4 Sum',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'LeetCode',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://leetcode.com/problems/4sum/',
    completed: false
  },
  {
    id: 'cp29',
    name: 'Kadane\'s Algorithm',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'LeetCode',
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    practiceLink: 'https://leetcode.com/problems/maximum-subarray/',
    completed: false
  },
  {
    id: 'cp30',
    name: 'Leaders in an Array',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/leaders-in-an-array/',
    completed: false
  },
  {
    id: 'cp31',
    name: 'Next Permutation',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Google', 'Amazon'],
    practiceLink: 'https://takeuforward.org/next-permutation/',
    completed: false
  },
  {
    id: 'cp32',
    name: 'Pascal\'s Triangle III',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/pascals-triangle-iii/',
    completed: false
  },
  {
    id: 'cp33',
    name: 'Print the matrix in spiral manner',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/print-the-matrix-in-spiral-manner/',
    completed: false
  },
  {
    id: 'cp34',
    name: 'Rearrange array elements by sign',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/rearrange-array-elements-by-sign/',
    completed: false
  },
  {
    id: 'cp35',
    name: 'Rotate matrix by 90 degrees',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/rotate-matrix-by-90-degrees/',
    completed: false
  },
  {
    id: 'cp36',
    name: 'Sort an array of 0\'s 1\'s and 2\'s',
    topic: 'Arrays',
    difficulty: 'Medium',
    platform: 'takeUforward',
    companyTags: ['Amazon', 'Microsoft'],
    practiceLink: 'https://takeuforward.org/sort-an-array-of-0s-1s-and-2s/',
    completed: false
  },
  {
    id: 'cp37',
    name: 'Two Sum',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'LeetCode',
    companyTags: ['Google', 'Amazon', 'Microsoft'],
    practiceLink: 'https://leetcode.com/problems/two-sum/',
    completed: false
  },
  {
    id: 'cp38',
    name: 'Largest Element',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/largest-element/',
    completed: false
  },
  {
    id: 'cp39',
    name: 'Left Rotate Array by K Places',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/left-rotate-array-by-k-places/',
    completed: false
  },
  {
    id: 'cp40',
    name: 'Left Rotate Array by One',
    topic: 'Arrays',
    difficulty: 'Easy',
    platform: 'takeUforward',
    companyTags: ['Amazon'],
    practiceLink: 'https://takeuforward.org/left-rotate-array-by-one/',
    completed: false
  }
];

function CompanyProblems() {
  const [problems, setProblems] = useState(companyProblems);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('companyProblemsProgress');
    if (savedProgress) {
      const parsedProgress = JSON.parse(savedProgress);
      setProblems(prevProblems => 
        prevProblems.map(problem => ({
          ...problem,
          completed: parsedProgress[problem.id] || false
        }))
      );
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    const progressMap = problems.reduce((acc, problem) => {
      acc[problem.id] = problem.completed;
      return acc;
    }, {} as Record<string, boolean>);
    localStorage.setItem('companyProblemsProgress', JSON.stringify(progressMap));
  }, [problems]);

  // Filter problems
  const filteredProblems = useMemo(() => {
    return problems.filter(problem => {
      const matchesSearch = problem.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTopic = selectedTopic === 'All' || problem.topic === selectedTopic;
      const matchesDifficulty = selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
      const matchesCompany = selectedCompany === 'All' || problem.companyTags.includes(selectedCompany);
      
      return matchesSearch && matchesTopic && matchesDifficulty && matchesCompany;
    });
  }, [problems, searchTerm, selectedTopic, selectedDifficulty, selectedCompany]);

  // Calculate progress statistics
  const stats = useMemo(() => {
    const total = problems.length;
    const solved = problems.filter(p => p.completed).length;
    const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
    
    return { total, solved, percentage };
  }, [problems]);

  const toggleProblemCompletion = (problemId: string) => {
    setProblems(prevProblems => 
      prevProblems.map(problem =>
        problem.id === problemId
          ? { ...problem, completed: !problem.completed }
          : problem
      )
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'LeetCode': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'GeeksforGeeks': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'takeUforward': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700';
      default: return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-200 dark:border-purple-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Premium + Company Interview Problems
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Practice problems asked by top companies in real interviews
              </p>
            </div>
            
            {/* Progress Stats */}
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.total}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.solved}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Solved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.percentage}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Complete</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search problems..."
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
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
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

            {/* Company Filter */}
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Companies</option>
              {companyList.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Problems Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Problem
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Topic
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Company Tags
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Practice
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProblems.map((problem) => (
                  <tr key={problem.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleProblemCompletion(problem.id)}
                        className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                          problem.completed
                            ? 'bg-blue-500 border-blue-500'
                            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                        }`}
                      >
                        {problem.completed && <Check className="w-3 h-3 text-white" />}
                      </button>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      problem.completed 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {problem.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        {problem.topic}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPlatformColor(problem.platform)}`}>
                        {problem.platform}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {problem.companyTags.map((company, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                          >
                            {company}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href={problem.practiceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                      >
                        <span>Solve</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredProblems.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No problems found</p>
              <p>Try adjusting your search or filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompanyProblems;
