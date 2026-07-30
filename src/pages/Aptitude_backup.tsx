import { useState } from 'react';
import { 
  Brain, 
  Calculator, 
  BookOpen, 
  MessageSquare, 
  ExternalLink, 
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BackToKit from '../components/BackToKit';

function Aptitude() {
  const [showSubCards, setShowSubCards] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-orange-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Aptitude Preparation</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-20 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Calculator className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
            Aptitude Preparation
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Master quantitative aptitude, logical reasoning, and verbal skills to excel in competitive exams and interviews.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {!showSubCards ? (
          // Main Aptitude Cards
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Choose Your Learning Path</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Aptitude Master Card */}
              <a
                href="https://www.indiabix.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-8 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-orange-900/20 rounded-xl flex items-center justify-center">
                    <Calculator className="w-8 h-8 text-orange-400" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <span className="text-sm font-medium">External Resource</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Aptitude Master
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Comprehensive aptitude preparation with thousands of practice questions, mock tests, and detailed solutions covering all topics.
                </p>
                <div className="flex items-center text-orange-400 font-semibold">
                  <span>Visit IndiaBix</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </a>

              {/* Aptitude Interview Ready Card */}
              <div
                onClick={() => setShowSubCards(true)}
                className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-8 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-orange-900/20 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-orange-400" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <span className="text-sm font-medium">Interactive Learning</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Aptitude Interview Ready
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Structured video tutorials and practice materials specifically designed for interview preparation with real-world examples.
                </p>
                <div className="flex items-center text-orange-400 font-semibold">
                  <span>Explore Topics</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Sub-category Cards
          <div>
            <div className="flex items-center mb-8">
              <button
                onClick={() => setShowSubCards(false)}
                className="inline-flex items-center space-x-2 text-gray-400 hover:text-orange-400 transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Aptitude</span>
              </button>
            </div>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Choose Your Focus Area</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Quantitative Card */}
              <a
                href="https://www.youtube.com/watch?v=tnc9ojITRg4&list=PLpyc33gOcbVA4qXMoQ5vmhefTruk5t9lt"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-900/20 rounded-xl flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <span className="text-xs font-medium">Quantitative Videos</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Quantitative
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Master mathematical concepts, problem-solving techniques, and quantitative analysis with comprehensive video tutorials.
                </p>
                <div className="flex items-center text-orange-400 font-semibold text-sm">
                  <span>Watch Videos</span>
                  <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </a>

              {/* Logical Card */}
              <a
                href="https://www.youtube.com/watch?v=x0WkptLF6oE&list=PLpyc33gOcbVADMKqylI__O_O_RMeHTyNK"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400">
                    <span className="text-xs font-medium">Video Series</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Quantitative
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Master mathematical concepts, problem-solving techniques, and quantitative analysis with comprehensive video tutorials.
                </p>
                <div className="flex items-center text-orange-400 font-semibold text-sm">
                  <span>Watch Videos</span>
                  <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </a>

              {/* Logical Card */}
              <a
                href="https://www.youtube.com/watch?v=x0WkptLF6oE&list=PLpyc33gOcbVADMKqylI__O_O_RMeHTyNK"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
                  <div className="w-12 h-12 bg-orange-900/20 rounded-xl flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <span className="text-xs font-medium">Logical Videos</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Logical
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Develop logical reasoning, pattern recognition, and analytical thinking skills through structured video lessons.
                </p>
                <div className="flex items-center text-orange-400 font-semibold text-sm">
                  <span>Watch Videos</span>
                  <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </a>

              {/* Verbal Card */}
              <div className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-orange-900/30 hover:border-orange-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-not-allowed opacity-75">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-900/20 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <span className="text-xs font-medium">Coming Soon</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Verbal
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Enhance verbal ability, communication skills, and language proficiency with comprehensive learning materials.
                </p>
                <div className="flex items-center text-orange-400 font-semibold text-sm">
                  <span>Coming Soon</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-orange-900/30 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Interview Kit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Aptitude;
