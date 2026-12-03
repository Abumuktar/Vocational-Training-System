import { useState, useEffect, useCallback } from 'react';
import { X, Clock, ChevronRight, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToolsPanel from './ToolsPanel';
import CircuitBoard from './CircuitBoard';
import InstructionPanel from './InstructionPanel';
import PerformancePanel from './PerformancePanel';
import AIAssistant from './AIAssistant';
import ControlPanel from './ControlPanel';

const SIMULATION_STEPS = [
  'Review the circuit diagram',
  'Identify required components',
  'Connect mains supply to MCB (Live)',
  'Connect MCB output to switch',
  'Connect switch to light fixture',
  'Connect mains supply to MCB (Neutral)',
  'Connect MCB neutral through junction box',
  'Connect junction box to light fixture (Neutral)',
  'Validate all connections',
  'Test the circuit',
];

const HINTS = [
  'Start by connecting the Live (brown) wire from the mains supply to the MCB input terminal.',
  'The MCB protects the circuit from overload. Connect its output to the switch.',
  'The neutral wire bypasses the switch and goes directly to the lamp via the junction box.',
  'Remember: switches only interrupt the live conductor, never the neutral.',
];

export default function SimulationWorkspace({
  simulation = {},
  onExit,
}) {
  const [toolsPanelCollapsed, setToolsPanelCollapsed] = useState(false);
  const [instructionCollapsed, setInstructionCollapsed] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [actions, setActions] = useState(0);
  const [errors, setErrors] = useState(0);
  const [startTime] = useState(Date.now());
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleConnectionMade = useCallback(() => {
    setActions((a) => a + 1);
    setScore((s) => Math.min(s + 15, 100));
    setCurrentStep((s) => Math.min(s + 1, SIMULATION_STEPS.length));
  }, []);

  const handleError = useCallback(() => {
    setActions((a) => a + 1);
    setErrors((e) => e + 1);
    setScore((s) => Math.max(s - 5, 0));
  }, []);

  // Mobile notice
  if (isMobile) {
    return (
      <div className="h-screen flex flex-col items-center justify-center p-6 bg-navy-50 text-center">
        <div className="w-16 h-16 rounded-2xl bg-electric-100 flex items-center justify-center mb-4">
          <Smartphone size={28} className="text-electric-500" />
        </div>
        <h2 className="text-lg font-bold text-navy-900 mb-2">Best on larger screens</h2>
        <p className="text-sm text-navy-500 mb-6 max-w-xs">
          The simulation workspace is optimised for tablets and desktops.
          Please switch to a larger screen for the best experience.
        </p>
        <Link to="/dashboard/workshop" className="btn-primary text-sm">
          Back to Workshop
        </Link>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-navy-100 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-1.5 rounded-lg text-navy-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Exit simulation"
          >
            <X size={18} />
          </button>
          <div className="h-5 w-px bg-navy-200" />
          <div>
            <h1 className="text-sm font-semibold text-navy-900">
              {simulation.title || 'Basic Lighting Circuit Installation'}
            </h1>
            <div className="flex items-center gap-2 text-[10px] text-navy-400">
              <span>Electrical Installation</span>
              <ChevronRight size={10} />
              <span>Domestic Wiring</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-navy-500">
            <div className="flex items-center gap-1 px-2 py-1 bg-electric-50 rounded-md">
              <span className="font-semibold text-electric-600">
                Step {currentStep + 1}
              </span>
              <span className="text-navy-400">/ {SIMULATION_STEPS.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-navy-50 rounded-md text-xs text-navy-500">
            <Clock size={12} />
            <span className="tabular-nums font-medium">
              {String(Math.floor((Date.now() - startTime) / 60000)).padStart(2, '0')}:
              {String(Math.floor(((Date.now() - startTime) / 1000) % 60)).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Tools panel */}
        <ToolsPanel
          selectedTool={selectedTool}
          onSelectTool={setSelectedTool}
          collapsed={toolsPanelCollapsed}
          onToggleCollapse={() => setToolsPanelCollapsed(!toolsPanelCollapsed)}
        />

        {/* Centre workspace */}
        <div className="flex-1 relative overflow-hidden">
          <ControlPanel
            zoom={zoom}
            onZoomIn={() => setZoom((z) => Math.min(z + 0.1, 2))}
            onZoomOut={() => setZoom((z) => Math.max(z - 0.1, 0.5))}
            onResetView={() => setZoom(1)}
            onUndo={() => {}}
            onRedo={() => {}}
            showGrid={showGrid}
            onToggleGrid={() => setShowGrid(!showGrid)}
          />
          <div
            className="w-full h-full"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            <CircuitBoard
              showGrid={showGrid}
              zoom={zoom}
              onConnectionMade={handleConnectionMade}
              onError={handleError}
            />
          </div>
        </div>

        {/* Instruction panel */}
        <InstructionPanel
          title="Install Lighting Circuit"
          steps={SIMULATION_STEPS}
          currentStep={currentStep}
          hints={HINTS}
          collapsed={instructionCollapsed}
          onToggleCollapse={() => setInstructionCollapsed(!instructionCollapsed)}
        />
      </div>

      {/* Performance bar */}
      <PerformancePanel
        score={score}
        startTime={startTime}
        actions={actions}
        errors={errors}
      />

      {/* AI assistant (floating) */}
      <AIAssistant />
    </div>
  );
}
