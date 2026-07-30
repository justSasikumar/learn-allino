import { Database, Cpu, Network, BookOpen, ArrowLeft } from 'lucide-react';
import BackToKit from '../components/BackToKit';

export default function CoreSubjectsHub() {
  return (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Core Subjects Hub</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Master Core Subjects
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Comprehensive coverage of computer science fundamentals and core concepts for technical interviews.
          </p>
        </div>
      </section>

      {/* Learning Cards Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* DBMS Card */}
          <a
            href="https://claude.ai/public/artifacts/f0c9d8af-d879-4bad-b3a0-03f4af0080ad"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Database Management Systems</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Master DBMS concepts, SQL, normalization, indexing, and transaction management for database-focused interviews.
              </p>
              <p className="text-sm text-gray-500 mb-4">Relational databases, SQL optimization, ER diagrams, and more.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Platform</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Start Learning</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>
          </a>

          {/* Operating Systems Card */}
          <a
            href="https://claude.ai/public/artifacts/199acb60-8180-4084-98f2-8786e244d921"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Cpu className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Operating Systems</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Deep dive into OS concepts including processes, threads, memory management, scheduling, and synchronization.
              </p>
              <p className="text-sm text-gray-500 mb-4">Deadlocks, virtual memory, file systems, and distributed systems.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Platform</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Start Learning</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>
          </a>

          {/* Computer Networks Card */}
          <a
            href="https://claude.ai/public/artifacts/fb76b0f7-1293-4b71-aa8f-7cb949d9ba98"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Network className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Computer Networks</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Learn networking fundamentals from OSI model to TCP/IP, protocols, routing, and network security concepts.
              </p>
              <p className="text-sm text-gray-500 mb-4">DNS, HTTP/HTTPS, socket programming, and network troubleshooting.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Platform</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Start Learning</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* Additional Benefits Section */}
        <div className="mt-16 bg-gray-900/30 backdrop-blur-sm rounded-2xl p-8 border border-green-950/30">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Why Learn Core Subjects?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex p-4 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Strong Foundation</h3>
              <p className="text-gray-300 text-sm">
                Build a solid understanding of fundamental computer science concepts that form the basis of all technical interviews.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Cpu className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Problem Solving</h3>
              <p className="text-gray-300 text-sm">
                Develop analytical thinking and problem-solving skills essential for tackling complex interview questions.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Network className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Interview Success</h3>
              <p className="text-gray-300 text-sm">
                Most top companies test core subjects thoroughly - mastering them gives you a competitive edge.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-green-950/30 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2026 Interview Kit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
