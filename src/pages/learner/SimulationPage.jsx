import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Zap, Play, AlertTriangle, X, ArrowLeft } from 'lucide-react';
import SimulationWorkspace from '../../components/simulation/SimulationWorkspace';
import { ELECTRICAL_COURSE } from '../../data/courses';

export default function SimulationPage() {
  const { simId } = useParams();
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const simulation = ELECTRICAL_COURSE.simulations.find((s) => s.id === simId) || {
    id: 'sim-default',
    title: 'Basic Lighting Circuit Installation',
    type: '2D',
    difficulty: 'Intermediate',
  };

  const handleExit = () => {
    setShowExitConfirm(true);
  };

  const confirmExit = () => {
    navigate('/dashboard/workshop');
  };

  // Intro modal
  if (showIntro) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/70 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="gradient-navy p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-xl bg-white/10">
                <Zap size={24} />
              </div>
              <div>
                <h1 className="text-lg font-bold">{simulation.title}</h1>
                <p className="text-sm text-white/70">Electrical Installation Simulation</p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs">{simulation.type}</span>
              <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs">{simulation.difficulty}</span>
              <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs">~25 min</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-sm font-semibold text-navy-900 mb-2">Objective</h3>
            <p className="text-sm text-navy-600 mb-4">
              Install a basic domestic lighting circuit by connecting the mains supply through an MCB
              to a switch and light fixture, following proper wiring conventions and safety procedures.
            </p>

            <h3 className="text-sm font-semibold text-navy-900 mb-2">What you will do</h3>
            <ul className="space-y-1.5 mb-4">
              {[
                'Review the circuit diagram',
                'Select the appropriate tools and materials',
                'Connect electrical components in the correct sequence',
                'Validate the completed circuit',
                'Receive a performance assessment',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-navy-600">
                  <div className="w-5 h-5 rounded-full bg-electric-100 text-electric-600 flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg mb-4">
              <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                This is a virtual simulation. All activities are safe. However, never attempt
                real electrical work without proper qualifications and supervision.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard/workshop')}
                className="btn-secondary text-sm flex-1"
              >
                <ArrowLeft size={14} className="mr-1" />
                Go Back
              </button>
              <button
                onClick={() => setShowIntro(false)}
                className="btn-primary text-sm flex-1"
              >
                <Play size={14} className="mr-1" />
                Start Simulation
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40">
      <SimulationWorkspace simulation={simulation} onExit={handleExit} />

      {/* Exit confirmation */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-xl bg-red-100">
                <AlertTriangle size={20} className="text-red-500" />
              </div>
              <h2 className="text-lg font-bold text-navy-900">Exit Simulation?</h2>
            </div>
            <p className="text-sm text-navy-500 mb-5">
              Your progress will be saved, but the current session will end.
              You can resume the simulation later from where you left off.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="btn-secondary text-sm flex-1"
              >
                Continue Working
              </button>
              <button
                onClick={confirmExit}
                className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-red-500 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-colors"
              >
                <X size={14} className="mr-1" />
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
