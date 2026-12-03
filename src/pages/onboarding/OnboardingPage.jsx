import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap, Briefcase, Hammer, TrendingUp, Heart, ArrowRight, ArrowLeft,
  CheckCircle2, Sparkles, Lock, Star, ChevronRight,
  Zap as ZapIcon, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer as HammerIcon, Layers, Building2,
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import useCourseStore from '../../store/useCourseStore';
import { VOCATIONAL_DISCIPLINES } from '../../data/courses';

const ICON_MAP = {
  Zap, Car, Flame, Droplets, Satellite, Monitor, Smartphone,
  Hammer: HammerIcon, Layers, Building2,
};

const GOALS = [
  { id: 'employment', label: 'Employment', description: 'Get hired in a vocational trade', icon: Briefcase },
  { id: 'self-employment', label: 'Self-Employment', description: 'Start my own business', icon: Hammer },
  { id: 'upgrade', label: 'Skill Upgrade', description: 'Improve my existing skills', icon: TrendingUp },
  { id: 'personal', label: 'Personal Development', description: 'Learn something new', icon: Heart },
];

const EXPERIENCE_LEVELS = [
  { id: 'beginner', label: 'Complete Beginner', description: 'No prior experience in vocational trades' },
  { id: 'some', label: 'Some Knowledge', description: 'Basic understanding or informal exposure' },
  { id: 'experienced', label: 'Experienced', description: 'Practical experience in one or more trades' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding, user } = useAuthStore();
  const { enrollInCourse } = useCourseStore();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [experience, setExperience] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('');
  const [animating, setAnimating] = useState(false);

  const totalSteps = 3;

  const goNext = () => {
    if (step === 1 && (!goal || !experience)) return;
    if (step === 2 && !selectedTrade) return;
    setAnimating(true);
    setTimeout(() => {
      setStep((s) => Math.min(s + 1, totalSteps));
      setAnimating(false);
    }, 200);
  };

  const goBack = () => {
    setAnimating(true);
    setTimeout(() => {
      setStep((s) => Math.max(s - 1, 1));
      setAnimating(false);
    }, 200);
  };

  const handleComplete = () => {
    completeOnboarding({ goal, experience, selectedTrade });
    if (selectedTrade) {
      enrollInCourse(selectedTrade);
    }
    navigate('/dashboard');
  };

  const canProceed =
    (step === 1 && goal && experience) ||
    (step === 2 && selectedTrade) ||
    step === 3;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-navy-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-electric-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-display font-bold text-navy-900">SkillForge</span>
          </div>

          {/* Progress indicator */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    s < step
                      ? 'bg-electric-500 text-white'
                      : s === step
                      ? 'bg-electric-500 text-white ring-4 ring-electric-100'
                      : 'bg-navy-100 text-navy-400'
                  }`}
                >
                  {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-8 sm:w-12 h-1 rounded-full transition-all duration-300 ${
                      s < step ? 'bg-electric-500' : 'bg-navy-100'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <span className="text-sm text-navy-400 hidden sm:block">
            Step {step} of {totalSteps}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div
          className={`w-full max-w-2xl transition-all duration-200 ${
            animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Step 1: Goals & Experience */}
          {step === 1 && (
            <div>
              <div className="text-center mb-10">
                <div className="w-16 h-16 rounded-2xl bg-electric-50 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-electric-500" />
                </div>
                <h1 className="text-3xl font-display font-bold text-navy-900 mb-3">
                  Welcome to SkillForge{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
                </h1>
                <p className="text-navy-500 text-lg">
                  Let's personalise your learning experience
                </p>
              </div>

              {/* Learning Goal */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-4">
                  What is your learning goal?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GOALS.map((g) => {
                    const Icon = g.icon;
                    const selected = goal === g.id;
                    return (
                      <button
                        key={g.id}
                        onClick={() => setGoal(g.id)}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          selected
                            ? 'border-electric-500 bg-electric-50 shadow-sm'
                            : 'border-navy-100 bg-white hover:border-navy-200'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            selected ? 'bg-electric-500 text-white' : 'bg-navy-50 text-navy-400'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className={`font-semibold ${selected ? 'text-electric-700' : 'text-navy-900'}`}>
                            {g.label}
                          </p>
                          <p className="text-sm text-navy-500">{g.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-4">
                  Your experience level
                </h3>
                <div className="space-y-3">
                  {EXPERIENCE_LEVELS.map((level) => {
                    const selected = experience === level.id;
                    return (
                      <button
                        key={level.id}
                        onClick={() => setExperience(level.id)}
                        className={`flex items-center justify-between w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          selected
                            ? 'border-electric-500 bg-electric-50'
                            : 'border-navy-100 bg-white hover:border-navy-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selected ? 'border-electric-500' : 'border-navy-300'
                            }`}
                          >
                            {selected && <div className="w-2.5 h-2.5 rounded-full bg-electric-500" />}
                          </div>
                          <div>
                            <p className={`font-semibold ${selected ? 'text-electric-700' : 'text-navy-900'}`}>
                              {level.label}
                            </p>
                            <p className="text-sm text-navy-500">{level.description}</p>
                          </div>
                        </div>
                        {selected && <CheckCircle2 className="w-5 h-5 text-electric-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Choose Trade */}
          {step === 2 && (
            <div>
              <div className="text-center mb-10">
                <h1 className="text-3xl font-display font-bold text-navy-900 mb-3">
                  Choose your first trade
                </h1>
                <p className="text-navy-500 text-lg">
                  Select a vocational discipline to begin learning
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VOCATIONAL_DISCIPLINES.map((disc) => {
                  const Icon = ICON_MAP[disc.icon] || Zap;
                  const selected = selectedTrade === disc.id;
                  const available = disc.available;

                  return (
                    <button
                      key={disc.id}
                      onClick={() => available && setSelectedTrade(disc.id)}
                      disabled={!available}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                        selected
                          ? 'border-electric-500 bg-electric-50 shadow-sm'
                          : available
                          ? 'border-navy-100 bg-white hover:border-navy-200 cursor-pointer'
                          : 'border-navy-50 bg-navy-50/50 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-electric-500 text-white'
                            : available
                            ? 'bg-navy-100 text-navy-500'
                            : 'bg-navy-100 text-navy-300'
                        }`}
                      >
                        {available ? (
                          <Icon className="w-5 h-5" />
                        ) : (
                          <Lock className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p
                            className={`font-semibold truncate ${
                              selected ? 'text-electric-700' : available ? 'text-navy-900' : 'text-navy-400'
                            }`}
                          >
                            {disc.title}
                          </p>
                        </div>
                        {available ? (
                          <div className="flex items-center gap-1 mt-0.5">
                            <Star className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
                            <span className="text-xs text-navy-500">
                              {disc.modules} modules · {disc.simulations} simulations
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-navy-400">Coming soon</span>
                        )}
                      </div>
                      {selected && <CheckCircle2 className="w-5 h-5 text-electric-500 shrink-0" />}
                      {available && !selected && <ChevronRight className="w-5 h-5 text-navy-300 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: All Set */}
          {step === 3 && (
            <div className="text-center">
              {/* Animated checkmark */}
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 bg-success-100 rounded-full animate-ping opacity-20" />
                <div className="relative w-24 h-24 bg-success-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
              </div>

              <h1 className="text-3xl font-display font-bold text-navy-900 mb-3">
                You're all set!
              </h1>
              <p className="text-navy-500 text-lg mb-10 max-w-md mx-auto">
                Your personalised learning path is ready. Let's start building your skills.
              </p>

              {/* Summary */}
              <div className="card p-6 text-left max-w-sm mx-auto mb-10">
                <h3 className="text-sm font-semibold text-navy-500 uppercase tracking-wider mb-4">
                  Your learning profile
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-navy-500 text-sm">Goal</span>
                    <span className="text-navy-900 font-medium text-sm capitalize">
                      {goal.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="border-t border-navy-50" />
                  <div className="flex items-center justify-between">
                    <span className="text-navy-500 text-sm">Experience</span>
                    <span className="text-navy-900 font-medium text-sm capitalize">
                      {EXPERIENCE_LEVELS.find((l) => l.id === experience)?.label}
                    </span>
                  </div>
                  <div className="border-t border-navy-50" />
                  <div className="flex items-center justify-between">
                    <span className="text-navy-500 text-sm">First trade</span>
                    <span className="text-electric-600 font-medium text-sm">
                      {VOCATIONAL_DISCIPLINES.find((d) => d.id === selectedTrade)?.title}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleComplete}
                className="btn-primary text-base px-10 py-4"
              >
                <span className="flex items-center gap-2">
                  Start Learning <ArrowRight className="w-5 h-5" />
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom navigation */}
      {step < 3 && (
        <div className="bg-white border-t border-navy-100 px-6 py-4">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <button
              onClick={goBack}
              disabled={step === 1}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                step === 1
                  ? 'text-navy-300 cursor-not-allowed'
                  : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <button
              onClick={goNext}
              disabled={!canProceed}
              className={`btn-primary ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span className="flex items-center gap-2">
                Continue <ArrowRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
