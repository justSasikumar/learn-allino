import { useState } from 'react';
import { 
  FileText, 
  ExternalLink, 
  ChevronRight,
  ArrowLeft,
  Clock,
  Code,
  Database,
  Brain,
  BookOpen
} from 'lucide-react';
import BackToKit from '../components/BackToKit';

function CheatSheets() {
  return (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Cheat Sheets</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-20 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-700 to-green-800 rounded-2xl flex items-center justify-center shadow-xl">
              <FileText className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
            Interview Cheat Sheets
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Quick reference guides and comprehensive cheat sheets for technical interviews and programming concepts.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Choose Your Cheat Sheet</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Cheat Sheet 1 - DSA */}
          <a
            href="https://claude.ai/public/artifacts/443327bc-6a24-4d8b-9dc0-59822ee6d88d"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-950/30 hover:border-green-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-950/20 rounded-xl flex items-center justify-center">
                <Code className="w-6 h-6 text-green-800" />
              </div>
              <div className="flex items-center space-x-2 text-green-800">
                <span className="text-xs font-medium">Available Now</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              DSA Cheat Sheet
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Complete data structures and algorithms reference guide with time complexity, space complexity, and implementation patterns.
            </p>
            <div className="flex items-center text-green-800 font-semibold text-sm">
              <span>View Cheat Sheet</span>
              <ChevronRight className="w-3 h-3 ml-1" />
            </div>
          </a>

          {/* Cheat Sheet 2 - System Design */}
          <div className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-950/30 hover:border-green-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-not-allowed opacity-75">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-950/20 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-green-800" />
              </div>
              <div className="flex items-center space-x-2 text-green-800">
                <span className="text-xs font-medium">Coming Soon</span>
                <Clock className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              System Design Cheat Sheet
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              System design patterns, architectural concepts, scalability principles, and interview preparation guide.
            </p>
            <div className="flex items-center text-green-800 font-semibold text-sm">
              <span>Coming Soon</span>
            </div>
          </div>

          {/* Cheat Sheet 3 - SQL */}
          <div className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-950/30 hover:border-green-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-not-allowed opacity-75">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-950/20 rounded-xl flex items-center justify-center">
                <Database className="w-6 h-6 text-green-800" />
              </div>
              <div className="flex items-center space-x-2 text-green-800">
                <span className="text-xs font-medium">Coming Soon</span>
                <Clock className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              SQL Cheat Sheet
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              SQL queries, joins, indexes, optimization techniques, and database interview questions reference.
            </p>
            <div className="flex items-center text-green-800 font-semibold text-sm">
              <span>Coming Soon</span>
            </div>
          </div>

          {/* Cheat Sheet 4 - Core Subjects */}
          <div className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-950/30 hover:border-green-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-not-allowed opacity-75">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-950/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-800" />
              </div>
              <div className="flex items-center space-x-2 text-green-800">
                <span className="text-xs font-medium">Coming Soon</span>
                <Clock className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Core Subjects Cheat Sheet
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Operating systems, computer networks, DBMS, and computer science fundamentals quick reference.
            </p>
            <div className="flex items-center text-green-800 font-semibold text-sm">
              <span>Coming Soon</span>
            </div>
          </div>

          {/* Cheat Sheet 5 - Interview Tips */}
          <div className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-950/30 hover:border-green-800/50 p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-not-allowed opacity-75">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-950/20 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-green-800" />
              </div>
              <div className="flex items-center space-x-2 text-green-800">
                <span className="text-xs font-medium">Coming Soon</span>
                <Clock className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Interview Tips Cheat Sheet
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Behavioral questions, STAR method, negotiation tips, and interview preparation checklist.
            </p>
            <div className="flex items-center text-green-800 font-semibold text-sm">
              <span>Coming Soon</span>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-green-950/30 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2026 Interview Kit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CheatSheets;
