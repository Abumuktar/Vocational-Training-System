import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer, Layers, Building2,
  Search, Star, Users, Clock, BookOpen, ArrowRight, SlidersHorizontal,
} from 'lucide-react';
import { VOCATIONAL_DISCIPLINES } from '../../data/courses';

const iconMap = {
  Zap, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer, Layers, Building2,
};

const filters = ['All', 'Available', 'Coming Soon'];

export default function ExplorePage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = VOCATIONAL_DISCIPLINES.filter((d) => {
    if (activeFilter === 'Available' && !d.available) return false;
    if (activeFilter === 'Coming Soon' && d.available) return false;
    if (searchQuery && !d.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-navy-50/30">
      {/* Page header */}
      <div className="gradient-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-400 mb-3">
            Vocational Academy
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Explore Vocational Skills
          </h1>
          <p className="text-lg text-navy-200 max-w-2xl leading-relaxed">
            Discover in-demand trades and start building practical skills through our interactive
            simulation-based training programmes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input
              type="text"
              placeholder="Search disciplines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-navy-400" />
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === f
                    ? 'bg-electric-500 text-white'
                    : 'bg-white text-navy-600 border border-navy-200 hover:border-electric-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-navy-500 mb-6">
          Showing {filtered.length} of {VOCATIONAL_DISCIPLINES.length} disciplines
        </p>

        {/* Disciplines grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d) => {
            const Icon = iconMap[d.icon] || Zap;
            const isAvailable = d.available;

            return (
              <div
                key={d.id}
                className={`flex flex-col p-6 rounded-2xl border bg-white transition-all duration-300 ${
                  isAvailable
                    ? 'border-navy-100 hover:shadow-lg hover:border-electric-200'
                    : 'border-navy-100 opacity-70'
                }`}
              >
                {/* Header row */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      isAvailable ? 'bg-electric-50 text-electric-600' : 'bg-navy-50 text-navy-400'
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  {isAvailable ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-success-100 text-success-700">
                      Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-navy-100 text-navy-500">
                      Coming Soon
                    </span>
                  )}
                </div>

                {/* Title and description */}
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">{d.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed mb-4 flex-1">
                  {d.description}
                </p>

                {/* Meta info */}
                <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
                  <div className="flex items-center gap-2 text-navy-500">
                    <BookOpen className="w-4 h-4 text-navy-400" />
                    <span>{d.modules} modules</span>
                  </div>
                  <div className="flex items-center gap-2 text-navy-500">
                    <Monitor className="w-4 h-4 text-navy-400" />
                    <span>{d.simulations} simulations</span>
                  </div>
                  <div className="flex items-center gap-2 text-navy-500">
                    <Clock className="w-4 h-4 text-navy-400" />
                    <span>{d.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-navy-500">
                    <Users className="w-4 h-4 text-navy-400" />
                    <span>{d.learners > 0 ? `${d.learners.toLocaleString()} learners` : '—'}</span>
                  </div>
                </div>

                {/* Rating */}
                {isAvailable && d.rating > 0 && (
                  <div className="flex items-center gap-1.5 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(d.rating)
                            ? 'fill-accent-400 text-accent-400'
                            : 'text-navy-200'
                        }`}
                      />
                    ))}
                    <span className="text-sm font-medium text-navy-600 ml-1">{d.rating}</span>
                  </div>
                )}

                {/* CTA */}
                {isAvailable ? (
                  <Link
                    to={`/explore/${d.id}`}
                    className="btn-primary w-full"
                  >
                    Enrol Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                ) : (
                  <button disabled className="btn-secondary w-full opacity-50 cursor-not-allowed">
                    Coming Soon
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-navy-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-navy-900 mb-2">No disciplines found</h3>
            <p className="text-navy-500">Try a different search term or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
