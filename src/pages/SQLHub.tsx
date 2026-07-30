import { Database, ExternalLink, BookOpen, ArrowLeft } from 'lucide-react';
import BackToKit from '../components/BackToKit';

export default function SQLHub() {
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
                  <Database className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">SQL Hub</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            SQL & Data Engineering Hub
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master SQL, database concepts, and data engineering fundamentals for technical interviews.
          </p>
        </div>
      </section>

      {/* Learning Cards Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Practice SQL Questions Card */}
          <a
            href="https://sql-mastry.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Practice Most Important SQL Questions</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Top 100+ SQL interview questions with detailed solutions. Practice queries that are frequently asked in technical interviews.
              </p>
              <p className="text-sm text-gray-500 mb-4">Covers joins, subqueries, aggregations, window functions, and more.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Platform</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Practice Now</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          </a>

          {/* Study A to Z SQL Card */}
          <a
            href="https://claude.ai/public/artifacts/7a88bc5f-12fb-4de3-8eda-7d815c385079"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Study A to Z SQL to Crack Interviews</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Complete SQL learning roadmap from basics to advanced topics. Master everything from SELECT statements to complex optimizations.
              </p>
              <p className="text-sm text-gray-500 mb-4">Structured learning path with practical examples and interview tips.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Platform</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Start Learning</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          </a>

          {/* Advanced Topics Card */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1">
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Advanced Data Engineering</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Coming Soon: Advanced topics including NoSQL databases, data warehousing, ETL pipelines, and big data technologies.
              </p>
              <p className="text-sm text-gray-500 mb-4">MongoDB, Redis, Cassandra, Spark, Hadoop, and more.</p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">Coming Soon</span>
                <div className="flex items-center text-gray-500">
                  <span className="text-sm font-semibold mr-1">Stay Tuned</span>
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </div>
              </div>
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
