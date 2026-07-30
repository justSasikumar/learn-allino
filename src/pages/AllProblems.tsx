import { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  TrendingUp, 
  Star, 
  Clock, 
  CheckCircle, 
  XCircle,
  ChevronDown,
  ArrowLeft,
  Hash,
  Building
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { generateAllProblems } from '../data/problemsData';

// Use the complete problem data
const allProblems = generateAllProblems();

function AllProblems() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [selectedCompany, setSelectedCompany] = useState('All Companies');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [showTopicDropdown, setShowTopicDropdown] = useState(false);
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [showDifficultyDropdown, setShowDifficultyDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Get unique values for filters
  const topics = useMemo(() => {
    const uniqueTopics = [...new Set(allProblems.map(p => p.topic))];
    return ['All Topics', ...uniqueTopics.sort()];
  }, []);

  const companies = useMemo(() => {
    const uniqueCompanies = [...new Set(allProblems.flatMap(p => p.companies))];
    return ['All Companies', ...uniqueCompanies.sort()];
  }, []);

  const difficulties = useMemo(() => {
    const uniqueDifficulties = [...new Set(allProblems.map(p => p.difficulty))];
    return ['All', ...uniqueDifficulties];
  }, []);

  // Filter problems based on current filters
  const filteredProblems = useMemo(() => {
    return allProblems.filter(problem => {
      const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          problem.topic.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTopic = selectedTopic === 'All Topics' || problem.topic === selectedTopic;
      const matchesCompany = selectedCompany === 'All Companies' || problem.companies.includes(selectedCompany);
      const matchesDifficulty = selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesTopic && matchesCompany && matchesDifficulty;
    });
  }, [searchTerm, selectedTopic, selectedCompany, selectedDifficulty]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderStars = (count: number) => {
    return '⭐'.repeat(count);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">All Problems</span>
              </Link>
            </div>
            <Link to="/" className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to DSA kit</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <section className="bg-gradient-to-br from-orange-50 to-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              DSA kit
            </h1>
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900">{allProblems.length}</div>
                <div className="text-sm text-slate-600">Total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">307</div>
                <div className="text-sm text-slate-600">Easy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">476</div>
                <div className="text-sm text-slate-600">Medium</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">254</div>
                <div className="text-sm text-slate-600">Hard</div>
              </div>
            </div>
            <div className="flex justify-center items-center space-x-8 text-slate-600">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>0 Easy</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>0 Med</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>0 Hard</span>
              </div>
            </div>
            <div className="text-lg text-slate-600 font-medium">
              0 / {allProblems.length} solved
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-900 placeholder-slate-500"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {/* Topic Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowTopicDropdown(!showTopicDropdown)}
                  className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <Hash className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-medium">{selectedTopic}</span>
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                </button>
                {showTopicDropdown && (
                  <div className="absolute top-full mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                    {topics.map(topic => (
                      <button
                        key={topic}
                        onClick={() => {
                          setSelectedTopic(topic);
                          setShowTopicDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Company Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
                  className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <Building className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-medium">{selectedCompany}</span>
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                </button>
                {showCompanyDropdown && (
                  <div className="absolute top-full mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                    {companies.map(company => (
                      <button
                        key={company}
                        onClick={() => {
                          setSelectedCompany(company);
                          setShowCompanyDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {company}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Difficulty Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowDifficultyDropdown(!showDifficultyDropdown)}
                  className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <TrendingUp className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-medium">{selectedDifficulty}</span>
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                </button>
                {showDifficultyDropdown && (
                  <div className="absolute top-full mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10">
                    {difficulties.map(difficulty => (
                      <button
                        key={difficulty}
                        onClick={() => {
                          setSelectedDifficulty(difficulty);
                          setShowDifficultyDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {difficulty}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <Filter className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-medium">{selectedStatus}</span>
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                </button>
                {showStatusDropdown && (
                  <div className="absolute top-full mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10">
                    {['All Status', 'Solved', 'Unsolved', 'Bookmarked'].map(status => (
                      <button
                        key={status}
                        onClick={() => {
                          setSelectedStatus(status);
                          setShowStatusDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reset Button */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTopic('All Topics');
                  setSelectedCompany('All Companies');
                  setSelectedDifficulty('All');
                  setSelectedStatus('All Status');
                }}
                className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <XCircle className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 text-slate-600">
          Showing {filteredProblems.length} of {allProblems.length} problems
        </div>

        {/* Problems Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Problem</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Topic</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Difficulty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Companies</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Stars</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredProblems.map((problem) => (
                  <tr key={problem.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">{problem.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-900 font-medium">{problem.title}</span>
                        <a
                          href="#"
                          className="ml-2 text-orange-500 hover:text-orange-600"
                          title="Bookmark problem"
                        >
                          <Star className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {problem.topic}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {problem.companies.map(company => (
                          <span key={company} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                            {company}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-yellow-500">{renderStars(problem.stars)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load More Button */}
        <div className="mt-8 text-center">
          <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300">
            <Clock className="w-4 h-4 mr-2" />
            Load More Problems
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-slate-400 text-sm">
              &copy; 2026 Interview Preparation kit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AllProblems;
