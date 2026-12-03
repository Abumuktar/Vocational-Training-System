import { Link } from 'react-router-dom';
import {
  Wrench, Zap, Play, Clock, BarChart3, Star,
  Monitor, Box, ArrowRight, Shield
} from 'lucide-react';
import { ELECTRICAL_COURSE } from '../../data/courses';

const difficultyConfig = {
  Foundation: { color: 'bg-success-50 text-success-700', icon: Star },
  Intermediate: { color: 'bg-accent-50 text-accent-700', icon: BarChart3 },
  Advanced: { color: 'bg-electric-50 text-electric-700', icon: Zap },
};

const typeConfig = {
  '2D': { icon: Monitor, label: '2D Interactive', color: 'text-electric-500' },
  '3D': { icon: Box, label: '3D Environment', color: 'text-accent-500' },
};

export default function WorkshopPage() {
  const simulations = ELECTRICAL_COURSE.simulations;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-navy-400 mb-2">
          <Link to="/dashboard" className="hover:text-electric-500">Dashboard</Link>
          <span>/</span>
          <span className="text-navy-700">Virtual Workshop</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-900 font-display">Virtual Workshop</h1>
            <p className="text-sm text-navy-500 mt-1">
              Practice electrical installation skills in safe, interactive simulation environments
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-electric-50 rounded-lg">
            <Zap size={16} className="text-electric-500" />
            <span className="text-xs font-semibold text-electric-700">Electrical Installation</span>
          </div>
        </div>
      </div>

      {/* Safety banner */}
      <div className="flex items-start gap-3 p-4 mb-6 bg-amber-50 border border-amber-200 rounded-xl">
        <Shield size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Safety First</p>
          <p className="text-xs text-amber-700 mt-0.5">
            All simulations take place in a safe virtual environment. Real electrical work must only
            be performed under qualified supervision with appropriate safety controls.
          </p>
        </div>
      </div>

      {/* Simulation grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {simulations.map((sim, index) => {
          const diff = difficultyConfig[sim.difficulty] || difficultyConfig.Foundation;
          const type = typeConfig[sim.type] || typeConfig['2D'];
          const DiffIcon = diff.icon;
          const TypeIcon = type.icon;
          const isAvailable = index < 3; // first 3 available as demo

          return (
            <div
              key={sim.id}
              className={`card overflow-hidden transition-all duration-200 ${
                isAvailable ? 'hover:shadow-lg hover:border-electric-200' : 'opacity-70'
              }`}
            >
              {/* Sim preview area */}
              <div className="h-36 bg-gradient-to-br from-navy-800 to-navy-900 relative flex items-center justify-center">
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%">
                    <pattern id={`grid-${sim.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill={`url(#grid-${sim.id})`} />
                  </svg>
                </div>
                <div className="text-center z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-2">
                    <Zap size={24} className="text-electric-400" />
                  </div>
                  <p className="text-xs text-white/70">Simulation Lab</p>
                </div>
                {/* Type badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-[10px] font-medium">
                  <TypeIcon size={10} />
                  {type.label}
                </div>
                {/* Number */}
                <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-bold">
                  {index + 1}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-semibold text-navy-900 mb-1">{sim.title}</h3>
                <p className="text-[11px] text-navy-400 mb-3">
                  Module: {ELECTRICAL_COURSE.modules.find((m) => m.id === sim.module)?.title || sim.module}
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${diff.color}`}>
                    <DiffIcon size={10} />
                    {sim.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-navy-400">
                    <Clock size={10} />
                    20-35 min
                  </span>
                </div>

                {isAvailable ? (
                  <Link
                    to={`/dashboard/simulation/${sim.id}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-electric-500 text-white text-xs font-semibold rounded-xl hover:bg-electric-600 transition-colors"
                  >
                    <Play size={14} />
                    Enter Workshop
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-100 text-navy-400 text-xs font-semibold rounded-xl cursor-not-allowed"
                  >
                    Complete previous modules first
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* How simulations work */}
      <div className="mt-10 p-6 bg-navy-50 rounded-2xl">
        <h2 className="text-lg font-bold text-navy-900 mb-4">How Simulations Work</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: '1', title: 'Review the Task', desc: 'Read the instructions and circuit diagram' },
            { step: '2', title: 'Select Tools', desc: 'Choose the right tools and materials' },
            { step: '3', title: 'Build the Circuit', desc: 'Connect components following the diagram' },
            { step: '4', title: 'Test & Validate', desc: 'Verify connections and receive your score' },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-electric-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                {item.step}
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">{item.title}</p>
                <p className="text-xs text-navy-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
