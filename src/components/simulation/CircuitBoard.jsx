import { useState, useCallback, useRef } from 'react';

// ── Electrical component definitions ───────────────────
const GRID = 20;
const snap = (v) => Math.round(v / GRID) * GRID;

const INITIAL_COMPONENTS = [
  {
    id: 'mains',
    type: 'power',
    label: 'Mains Supply',
    x: 80,
    y: 160,
    width: 80,
    height: 60,
    terminals: [
      { id: 'mains-out-l', label: 'L', x: 80, y: 170, side: 'right' },
      { id: 'mains-out-n', label: 'N', x: 80, y: 200, side: 'right' },
    ],
  },
  {
    id: 'mcb',
    type: 'mcb',
    label: 'MCB (6A)',
    x: 240,
    y: 140,
    width: 60,
    height: 80,
    terminals: [
      { id: 'mcb-in', label: 'IN', x: 0, y: 20, side: 'left' },
      { id: 'mcb-out', label: 'OUT', x: 60, y: 20, side: 'right' },
      { id: 'mcb-n-in', label: 'N-IN', x: 0, y: 60, side: 'left' },
      { id: 'mcb-n-out', label: 'N-OUT', x: 60, y: 60, side: 'right' },
    ],
  },
  {
    id: 'switch',
    type: 'switch',
    label: 'Light Switch',
    x: 420,
    y: 140,
    width: 60,
    height: 60,
    terminals: [
      { id: 'sw-in', label: 'COM', x: 0, y: 30, side: 'left' },
      { id: 'sw-out', label: 'L1', x: 60, y: 30, side: 'right' },
    ],
  },
  {
    id: 'lamp',
    type: 'lamp',
    label: 'Light Fixture',
    x: 600,
    y: 140,
    width: 70,
    height: 70,
    terminals: [
      { id: 'lamp-l', label: 'L', x: 0, y: 25, side: 'left' },
      { id: 'lamp-n', label: 'N', x: 0, y: 50, side: 'left' },
    ],
  },
  {
    id: 'junction',
    type: 'junction',
    label: 'Junction Box',
    x: 420,
    y: 260,
    width: 60,
    height: 50,
    terminals: [
      { id: 'jb-in', label: 'N-IN', x: 0, y: 25, side: 'left' },
      { id: 'jb-out', label: 'N-OUT', x: 60, y: 25, side: 'right' },
    ],
  },
];

// Valid wiring connections for the lighting circuit
const CORRECT_CONNECTIONS = [
  ['mains-out-l', 'mcb-in'],
  ['mcb-out', 'sw-in'],
  ['sw-out', 'lamp-l'],
  ['mains-out-n', 'mcb-n-in'],
  ['mcb-n-out', 'jb-in'],
  ['jb-out', 'lamp-n'],
];

function getTerminalPos(components, terminalId) {
  for (const comp of components) {
    for (const t of comp.terminals) {
      if (t.id === terminalId) {
        return { x: comp.x + t.x, y: comp.y + t.y };
      }
    }
  }
  return null;
}

function isConnectionCorrect(fromId, toId) {
  return CORRECT_CONNECTIONS.some(
    ([a, b]) => (a === fromId && b === toId) || (a === toId && b === fromId)
  );
}

function allCorrectMade(connections) {
  return CORRECT_CONNECTIONS.every(([a, b]) =>
    connections.some(
      (c) =>
        (c.from === a && c.to === b) || (c.from === b && c.to === a)
    )
  );
}

// ── SVG sub-components ─────────────────────────────────

function PowerSource({ comp }) {
  return (
    <g>
      <rect x={0} y={0} width={comp.width} height={comp.height} rx={6} fill="#f0fdf4" stroke="#16A34A" strokeWidth={1.5} />
      <text x={comp.width / 2} y={16} textAnchor="middle" className="text-[9px] font-semibold fill-success-700">AC MAINS</text>
      <text x={comp.width / 2} y={30} textAnchor="middle" className="text-[8px] fill-success-600">230V</text>
      {/* wave symbol */}
      <path d={`M ${comp.width / 2 - 12} 42 Q ${comp.width / 2 - 6} 34, ${comp.width / 2} 42 Q ${comp.width / 2 + 6} 50, ${comp.width / 2 + 12} 42`}
        fill="none" stroke="#16A34A" strokeWidth={1.5} />
    </g>
  );
}

function MCBComponent({ comp }) {
  return (
    <g>
      <rect x={0} y={0} width={comp.width} height={comp.height} rx={5} fill="#eff6ff" stroke="#2563EB" strokeWidth={1.5} />
      <rect x={15} y={6} width={30} height={12} rx={2} fill="#2563EB" />
      <text x={30} y={15} textAnchor="middle" className="text-[7px] font-bold fill-white">MCB</text>
      <text x={comp.width / 2} y={32} textAnchor="middle" className="text-[7px] fill-electric-600">6A</text>
      {/* switch lever */}
      <line x1={30} y1={38} x2={30} y2={52} stroke="#2563EB" strokeWidth={2} strokeLinecap="round" />
      <circle cx={30} cy={52} r={3} fill="#2563EB" />
      <text x={8} y={72} className="text-[7px] fill-navy-400">L</text>
      <text x={8} y={76} className="text-[6px] fill-navy-300">N</text>
    </g>
  );
}

function SwitchComponent({ comp, isOn }) {
  return (
    <g>
      <rect x={0} y={0} width={comp.width} height={comp.height} rx={5} fill={isOn ? '#fefce8' : '#f9fafb'} stroke={isOn ? '#F59E0B' : '#9ca3af'} strokeWidth={1.5} />
      <text x={comp.width / 2} y={14} textAnchor="middle" className="text-[8px] font-semibold fill-navy-700">SWITCH</text>
      {/* switch visualisation */}
      <circle cx={18} cy={36} r={4} fill={isOn ? '#F59E0B' : '#9ca3af'} />
      <line x1={18} y1={36} x2={isOn ? 42 : 38} y2={isOn ? 36 : 28} stroke={isOn ? '#F59E0B' : '#9ca3af'} strokeWidth={2} strokeLinecap="round" />
      <circle cx={42} cy={36} r={4} fill="none" stroke={isOn ? '#F59E0B' : '#9ca3af'} strokeWidth={1.5} />
    </g>
  );
}

function LampComponent({ comp, isLit }) {
  return (
    <g>
      <rect x={0} y={0} width={comp.width} height={comp.height} rx={8} fill={isLit ? '#fefce8' : '#f9fafb'} stroke={isLit ? '#F59E0B' : '#d1d5db'} strokeWidth={1.5} />
      {isLit && (
        <circle cx={comp.width / 2} cy={comp.height / 2 - 2} r={28} fill="#FEF9C3" opacity={0.5} />
      )}
      {/* bulb shape */}
      <circle cx={comp.width / 2} cy={comp.height / 2 - 4} r={14} fill={isLit ? '#FBBF24' : '#e5e7eb'} stroke={isLit ? '#F59E0B' : '#9ca3af'} strokeWidth={1.5} />
      <rect x={comp.width / 2 - 6} y={comp.height / 2 + 10} width={12} height={6} rx={1} fill={isLit ? '#D97706' : '#9ca3af'} />
      {/* filament lines */}
      {isLit && (
        <>
          <line x1={comp.width / 2 - 4} y1={comp.height / 2 - 10} x2={comp.width / 2 - 2} y2={comp.height / 2 - 2} stroke="#92400E" strokeWidth={0.8} />
          <line x1={comp.width / 2 + 4} y1={comp.height / 2 - 10} x2={comp.width / 2 + 2} y2={comp.height / 2 - 2} stroke="#92400E" strokeWidth={0.8} />
        </>
      )}
      <text x={comp.width / 2} y={comp.height - 4} textAnchor="middle" className="text-[7px] fill-navy-500">LAMP</text>
    </g>
  );
}

function JunctionBox({ comp }) {
  return (
    <g>
      <rect x={0} y={0} width={comp.width} height={comp.height} rx={4} fill="#f5f3ff" stroke="#7c3aed" strokeWidth={1.5} strokeDasharray="4 2" />
      <text x={comp.width / 2} y={18} textAnchor="middle" className="text-[8px] font-semibold fill-purple-700">JB</text>
      <text x={comp.width / 2} y={32} textAnchor="middle" className="text-[7px] fill-purple-500">Neutral</text>
    </g>
  );
}

function Terminal({ pos, id, label, isActive, isConnected, isCorrect, onClick }) {
  const radius = 6;
  return (
    <g
      onClick={(e) => { e.stopPropagation(); onClick(id); }}
      className="cursor-pointer"
    >
      <circle
        cx={pos.x}
        cy={pos.y}
        r={isActive ? radius + 3 : radius}
        fill={isConnected ? (isCorrect ? '#dcfce7' : '#fecaca') : isActive ? '#dbeafe' : 'white'}
        stroke={isConnected ? (isCorrect ? '#16A34A' : '#ef4444') : isActive ? '#2563EB' : '#94a3b8'}
        strokeWidth={isActive ? 2 : 1.5}
        className="transition-all duration-200"
      />
      {isConnected && isCorrect && (
        <circle cx={pos.x} cy={pos.y} r={radius + 6} fill="none" stroke="#16A34A" strokeWidth={1} opacity={0.3}>
          <animate attributeName="r" from={String(radius + 3)} to={String(radius + 10)} dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.4" to="0" dur="1.5s" repeatCount="indefinite" />
        </circle>
      )}
      <circle cx={pos.x} cy={pos.y} r={2.5} fill={isConnected ? (isCorrect ? '#16A34A' : '#ef4444') : '#64748b'} />
      <text
        x={pos.x}
        y={pos.y - 10}
        textAnchor="middle"
        className="text-[7px] font-medium fill-navy-500 pointer-events-none select-none"
      >
        {label}
      </text>
    </g>
  );
}

// ── Main CircuitBoard ──────────────────────────────────

export default function CircuitBoard({ showGrid = true, zoom = 1, onConnectionMade, onError }) {
  const [components] = useState(INITIAL_COMPONENTS);
  const [connections, setConnections] = useState([]);
  const [activeTerminal, setActiveTerminal] = useState(null);
  const [mousePos, setMousePos] = useState(null);
  const [incorrectFlash, setIncorrectFlash] = useState(null);
  const svgRef = useRef(null);

  const isCircuitComplete = allCorrectMade(connections);
  const isLit = isCircuitComplete;

  const getConnectedTerminals = useCallback(() => {
    const set = new Set();
    connections.forEach((c) => { set.add(c.from); set.add(c.to); });
    return set;
  }, [connections]);

  const connectedSet = getConnectedTerminals();

  const handleTerminalClick = useCallback(
    (terminalId) => {
      if (!activeTerminal) {
        setActiveTerminal(terminalId);
        return;
      }

      if (activeTerminal === terminalId) {
        setActiveTerminal(null);
        return;
      }

      // Check if already connected
      const alreadyConnected = connections.some(
        (c) =>
          (c.from === activeTerminal && c.to === terminalId) ||
          (c.from === terminalId && c.to === activeTerminal)
      );
      if (alreadyConnected) {
        setActiveTerminal(null);
        return;
      }

      const correct = isConnectionCorrect(activeTerminal, terminalId);
      const newConn = { id: `${activeTerminal}--${terminalId}`, from: activeTerminal, to: terminalId, correct };

      setConnections((prev) => [...prev, newConn]);
      setActiveTerminal(null);

      if (correct) {
        onConnectionMade?.();
      } else {
        onError?.();
        setIncorrectFlash(newConn.id);
        setTimeout(() => {
          setConnections((prev) => prev.filter((c) => c.id !== newConn.id));
          setIncorrectFlash(null);
        }, 1200);
      }
    },
    [activeTerminal, connections, onConnectionMade, onError]
  );

  const handleSvgMouseMove = useCallback(
    (e) => {
      if (!activeTerminal || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / zoom,
        y: (e.clientY - rect.top) / zoom,
      });
    },
    [activeTerminal, zoom]
  );

  const handleSvgClick = useCallback(() => {
    if (activeTerminal) setActiveTerminal(null);
  }, [activeTerminal]);

  const renderComponent = (comp) => {
    const props = { comp };
    switch (comp.type) {
      case 'power': return <PowerSource {...props} />;
      case 'mcb': return <MCBComponent {...props} />;
      case 'switch': return <SwitchComponent {...props} isOn={isLit} />;
      case 'lamp': return <LampComponent {...props} isLit={isLit} />;
      case 'junction': return <JunctionBox {...props} />;
      default: return null;
    }
  };

  return (
    <div className="relative w-full h-full bg-slate-50 overflow-hidden">
      {/* Completion overlay */}
      {isCircuitComplete && (
        <div className="absolute inset-0 z-10 pointer-events-none flex items-start justify-center pt-16">
          <div className="bg-success-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce pointer-events-auto">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="10" fill="white" fillOpacity="0.2" />
              <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-semibold text-sm">Circuit Complete! Light is ON</span>
          </div>
        </div>
      )}

      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 800 420"
        className="select-none"
        onMouseMove={handleSvgMouseMove}
        onClick={handleSvgClick}
      >
        {/* Grid */}
        {showGrid && (
          <defs>
            <pattern id="grid" width={GRID} height={GRID} patternUnits="userSpaceOnUse">
              <path d={`M ${GRID} 0 L 0 0 0 ${GRID}`} fill="none" stroke="#e2e8f0" strokeWidth={0.5} />
            </pattern>
            <pattern id="grid-major" width={GRID * 5} height={GRID * 5} patternUnits="userSpaceOnUse">
              <path d={`M ${GRID * 5} 0 L 0 0 0 ${GRID * 5}`} fill="none" stroke="#cbd5e1" strokeWidth={0.5} />
            </pattern>
          </defs>
        )}
        {showGrid && (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#grid-major)" />
          </>
        )}

        {/* Wires (connections) */}
        {connections.map((conn) => {
          const fromPos = getTerminalPos(components, conn.from);
          const toPos = getTerminalPos(components, conn.to);
          if (!fromPos || !toPos) return null;
          const midX = (fromPos.x + toPos.x) / 2;
          const isFlashing = incorrectFlash === conn.id;

          return (
            <g key={conn.id}>
              <path
                d={`M ${fromPos.x} ${fromPos.y} C ${midX} ${fromPos.y}, ${midX} ${toPos.y}, ${toPos.x} ${toPos.y}`}
                fill="none"
                stroke={conn.correct ? '#16A34A' : '#ef4444'}
                strokeWidth={conn.correct ? 2.5 : 2}
                strokeLinecap="round"
                className={isFlashing ? 'animate-pulse' : ''}
                opacity={isFlashing ? 0.6 : 1}
              />
              {conn.correct && isCircuitComplete && (
                <path
                  d={`M ${fromPos.x} ${fromPos.y} C ${midX} ${fromPos.y}, ${midX} ${toPos.y}, ${toPos.x} ${toPos.y}`}
                  fill="none"
                  stroke="#86efac"
                  strokeWidth={5}
                  strokeLinecap="round"
                  opacity={0.3}
                />
              )}
            </g>
          );
        })}

        {/* Active wire being drawn */}
        {activeTerminal && mousePos && (
          <>
            {(() => {
              const fromPos = getTerminalPos(components, activeTerminal);
              if (!fromPos) return null;
              return (
                <line
                  x1={fromPos.x}
                  y1={fromPos.y}
                  x2={mousePos.x}
                  y2={mousePos.y}
                  stroke="#2563EB"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  opacity={0.6}
                />
              );
            })()}
          </>
        )}

        {/* Components */}
        {components.map((comp) => (
          <g key={comp.id} transform={`translate(${comp.x}, ${comp.y})`}>
            {renderComponent(comp)}
          </g>
        ))}

        {/* Component labels below */}
        {components.map((comp) => (
          <text
            key={`label-${comp.id}`}
            x={comp.x + comp.width / 2}
            y={comp.y + comp.height + 14}
            textAnchor="middle"
            className="text-[8px] fill-navy-400 pointer-events-none select-none"
          >
            {comp.label}
          </text>
        ))}

        {/* Terminals */}
        {components.map((comp) =>
          comp.terminals.map((terminal) => {
            const pos = { x: comp.x + terminal.x, y: comp.y + terminal.y };
            const isConnected = connectedSet.has(terminal.id);
            const isCorrectConn = connections.some(
              (c) => (c.from === terminal.id || c.to === terminal.id) && c.correct
            );
            return (
              <Terminal
                key={terminal.id}
                pos={pos}
                id={terminal.id}
                label={terminal.label}
                isActive={activeTerminal === terminal.id}
                isConnected={isConnected}
                isCorrect={isCorrectConn}
                onClick={handleTerminalClick}
              />
            );
          })
        )}

        {/* Instructions watermark */}
        {connections.length === 0 && (
          <text x={400} y={380} textAnchor="middle" className="text-[11px] fill-navy-300 pointer-events-none select-none">
            Click a terminal point to start connecting the circuit
          </text>
        )}
      </svg>
    </div>
  );
}
