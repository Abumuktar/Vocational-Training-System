import { useState } from 'react';
import {
  ZoomIn, ZoomOut, RotateCcw, Undo2, Redo2,
  Grid3X3, Maximize, Minimize
} from 'lucide-react';

export default function ControlPanel({
  zoom = 1,
  onZoomIn,
  onZoomOut,
  onResetView,
  onUndo,
  onRedo,
  showGrid,
  onToggleGrid,
  canUndo = false,
  canRedo = false,
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const controls = [
    { icon: ZoomIn, label: 'Zoom In', onClick: onZoomIn, disabled: zoom >= 2 },
    { icon: ZoomOut, label: 'Zoom Out', onClick: onZoomOut, disabled: zoom <= 0.5 },
    { divider: true },
    { icon: Undo2, label: 'Undo', onClick: onUndo, disabled: !canUndo },
    { icon: Redo2, label: 'Redo', onClick: onRedo, disabled: !canRedo },
    { divider: true },
    { icon: Grid3X3, label: 'Toggle Grid', onClick: onToggleGrid, active: showGrid },
    { icon: RotateCcw, label: 'Reset View', onClick: onResetView },
    { icon: isFullscreen ? Minimize : Maximize, label: 'Fullscreen', onClick: toggleFullscreen },
  ];

  return (
    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0.5 px-2 py-1.5 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-navy-100">
      {controls.map((control, index) => {
        if (control.divider) {
          return <div key={index} className="w-px h-5 bg-navy-200 mx-0.5" />;
        }

        const Icon = control.icon;
        return (
          <button
            key={control.label}
            onClick={control.onClick}
            disabled={control.disabled}
            title={control.label}
            className={`p-1.5 rounded-lg transition-all duration-150 ${
              control.active
                ? 'bg-electric-100 text-electric-600'
                : 'text-navy-500 hover:text-navy-700 hover:bg-navy-100'
            } disabled:opacity-30 disabled:cursor-not-allowed`}
          >
            <Icon size={16} />
          </button>
        );
      })}
      {/* Zoom label */}
      <div className="pl-1 ml-0.5 border-l border-navy-200">
        <span className="text-[10px] font-medium text-navy-500 tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
      </div>
    </div>
  );
}
