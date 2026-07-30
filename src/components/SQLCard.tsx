import { Database } from 'lucide-react';

export default function SQLCard() {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col">
      <a
        href="/sql-hub"
        className="flex flex-col flex-1"
      >
        <div className="p-6 flex-1">
          <div className="inline-flex p-3 rounded-lg bg-teal-50 text-teal-500 mb-4">
            <Database className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">SQL + Data Engineering</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Practice SQL and database concepts used in interviews.
          </p>
        </div>
        <div className="p-6 pt-0">
          <div className="flex items-center justify-between">
            <span className="text-xs text-teal-600 font-medium">Interactive Platform</span>
            <div className="flex items-center text-teal-600">
              <span className="text-sm font-semibold mr-1">Start Learning</span>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
