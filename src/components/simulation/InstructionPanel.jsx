import { useState } from 'react';
import {
  CheckCircle2, Circle, ChevronRight, Lightbulb,
  PanelRightClose, PanelRightOpen, AlertCircle
} from 'lucide-react';

export default function InstructionPanel({
  title = 'Task Instructions',
  steps = [],
  currentStep = 0,
  hints = [],
  collapsed,
  onToggleCollapse,
}) {
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  const handleShowHint = () => {
    if (!showHint) {
      setShowHint(true);
      setHintIndex(0);
    } else if (hintIndex < hints.length - 1) {
      setHintIndex(hintIndex + 1);
    }
  };

  if (collapsed) {
    return (
      <button
        onClick={onToggleCollapse}
        className="w-10 bg-white border-l border-navy-100 flex flex-col items-center pt-4 hover:bg-navy-50 transition-colors"
        title="Show instructions"
      >
        <PanelRightOpen size={18} className="text-navy-400" />
        <span className="text-[10px] text-navy-400 mt-2 writing-mode-vertical" style={{ writingMode: 'vertical-rl' }}>
          Instructions
        </span>
      </button>
    );
  }

  return (
    <div className="w-72 bg-white border-l border-navy-100 flex flex-col h-full">
      {/* Header */}
      <div className="p-3 border-b border-navy-100 flex items-center justify-between">
        <h3 className="font-semibold text-navy-900 text-sm">{title}</h3>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded text-navy-400 hover:text-navy-600 hover:bg-navy-50 transition-colors"
        >
          <PanelRightClose size={16} />
        </button>
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isUpcoming = index > currentStep;

            return (
              <div
                key={index}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-all duration-200 ${
                  isCurrent
                    ? 'bg-electric-50 border border-electric-200'
                    : isCompleted
                    ? 'bg-success-50/50'
                    : ''
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 size={16} className="text-success-500" />
                  ) : isCurrent ? (
                    <div className="w-4 h-4 rounded-full border-2 border-electric-500 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-electric-500 animate-pulse" />
                    </div>
                  ) : (
                    <Circle size={16} className="text-navy-300" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs leading-relaxed ${
                      isCompleted
                        ? 'text-success-700 line-through decoration-success-300'
                        : isCurrent
                        ? 'text-electric-700 font-medium'
                        : 'text-navy-400'
                    }`}
                  >
                    <span className="text-[10px] font-semibold mr-1.5 opacity-60">
                      {index + 1}.
                    </span>
                    {step}
                  </p>
                  {isCurrent && (
                    <div className="flex items-center gap-1 mt-1">
                      <ChevronRight size={10} className="text-electric-400" />
                      <span className="text-[10px] text-electric-500 font-medium">Current step</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress summary */}
        <div className="mt-4 p-2.5 bg-navy-50 rounded-lg">
          <div className="flex items-center justify-between text-[10px] text-navy-500 mb-1.5">
            <span>Progress</span>
            <span className="font-semibold">
              {currentStep} / {steps.length}
            </span>
          </div>
          <div className="w-full h-1.5 bg-navy-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-electric-500 rounded-full transition-all duration-500"
              style={{ width: `${steps.length > 0 ? (currentStep / steps.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hint section */}
      <div className="p-3 border-t border-navy-100">
        {showHint && hints.length > 0 && (
          <div className="mb-2 p-2.5 bg-accent-50 border border-accent-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Lightbulb size={14} className="text-accent-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-semibold text-accent-700 mb-0.5">
                  Hint {hintIndex + 1} of {hints.length}
                </p>
                <p className="text-xs text-accent-800 leading-relaxed">{hints[hintIndex]}</p>
              </div>
            </div>
          </div>
        )}
        <button
          onClick={handleShowHint}
          disabled={hints.length === 0}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-accent-50 text-accent-700 hover:bg-accent-100"
        >
          <Lightbulb size={14} />
          {!showHint
            ? 'Show Hint'
            : hintIndex < hints.length - 1
            ? 'Next Hint'
            : 'No More Hints'}
        </button>

        {/* Safety notice */}
        <div className="flex items-start gap-1.5 mt-2 p-2 bg-red-50 rounded-lg">
          <AlertCircle size={12} className="text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-red-600 leading-relaxed">
            Always follow safety procedures. Ensure power is isolated before making connections.
          </p>
        </div>
      </div>
    </div>
  );
}
