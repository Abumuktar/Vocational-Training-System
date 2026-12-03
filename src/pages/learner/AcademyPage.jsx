import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer, Layers, Building2, Star, Users, Clock, BookOpen, Lock,
} from 'lucide-react';
import { VOCATIONAL_DISCIPLINES } from '../../data/courses';

const iconMap = {
  Zap, Car, Flame, Droplets, Satellite, Monitor, Smartphone, Hammer, Layers, Building2,
};

const tabs = ['All', 'Available', 'Coming Soon'];

export default function AcademyPage() {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  const filtered = VOCATIONAL_DISCIPLINES.filter((d) => {
    if (activeTab === 'Available') return d.available;
    if (activeTab === 'Coming Soon') return !d.available;
    return true;
  });

  return (
    <div>
      {/* header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-900">Vocational Academy</h1>
        <p className="text-navy-500 mt-1">Explore vocational disciplines and start building real-world skills.</p>
      </div>

      {/* featured course */}
      <div className="gradient-electric rounded-2xl p-6 md:p-8 text-white mb-8 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full" />
        <span className="inline-block text-xs font-bold uppercase tracking-wider bg-accent-500 text-white rounded-full px-3 py-1 mb-3">
          Available Now
        </span>
        <h2 className="text-xl md:text-2xl font-display font-bold">Electrical Installation</h2>
        <p className="mt-2 text-white/80 max-w-lg text-sm">
          Master domestic and industrial electrical installation through interactive simulations.
          From safety fundamentals to fault diagnosis.
        </p>
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-white/70">
          <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 9 Modules</span>
          <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> 6 Simulations</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 12 Weeks</span>
          <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 2,340 Learners</span>
        </div>
        <button
          onClick={() => navigate('/dashboard/course/electrical-installation')}
          className="mt-5 inline-flex items-center gap-2 bg-white text-electric-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-white/90 transition"
        >
          View Course
        </button>
      </div>

      {/* tabs */}
      <div className="flex gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === t
                ? 'bg-electric-500 text-white'
                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((d) => {
          const Icon = iconMap[d.icon] || Zap;
          return (
            <div key={d.id} className={`card p-5 flex flex-col ${!d.available ? 'opacity-70' : ''}`}>
              <div className="flex items-start justify-between">
                <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${
                  d.available ? 'bg-electric-50 text-electric-500' : 'bg-navy-100 text-navy-400'
                }`}>
                  <Icon className="w-5 h-5" />
                </span>
                {d.available ? (
                  <span className="text-xs font-semibold text-success-500 bg-success-50 rounded-full px-2.5 py-0.5">
                    Available
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-navy-400 bg-navy-100 rounded-full px-2.5 py-0.5 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Coming Soon
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-semibold text-navy-900">{d.title}</h3>
              <p className="mt-1 text-sm text-navy-500 flex-1 line-clamp-2">{d.description}</p>

              <div className="mt-4 flex items-center gap-3 text-xs text-navy-500">
                <span>{d.modules} Modules</span>
                <span className="w-1 h-1 rounded-full bg-navy-300" />
                <span>{d.simulations} Sims</span>
                <span className="w-1 h-1 rounded-full bg-navy-300" />
                <span>{d.duration}</span>
              </div>

              {d.available && d.rating > 0 && (
                <div className="mt-2 flex items-center gap-1 text-xs">
                  <Star className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
                  <span className="font-medium text-navy-700">{d.rating}</span>
                  <span className="text-navy-400">({d.learners?.toLocaleString()} learners)</span>
                </div>
              )}

              <div className="mt-4">
                {d.available ? (
                  <button
                    onClick={() => navigate(`/dashboard/course/${d.id}`)}
                    className="btn-primary w-full text-sm py-2.5"
                  >
                    Enrol Now
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 text-sm font-semibold text-navy-400 bg-navy-100 rounded-xl cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
