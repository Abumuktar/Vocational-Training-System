import { useState } from 'react';
import {
  Zap, Activity, CircuitBoard, Wrench, Scissors, ScanLine,
  Cable, ToggleLeft, Square, ShieldCheck, Lightbulb,
  ChevronDown, ChevronRight, Search
} from 'lucide-react';

const TOOL_CATEGORIES = [
  {
    name: 'Testing',
    icon: Activity,
    tools: [
      { id: 'multimeter', name: 'Multimeter', description: 'Measure voltage, current and resistance', icon: Activity },
      { id: 'voltage-tester', name: 'Voltage Tester', description: 'Detect presence of voltage', icon: Zap },
      { id: 'continuity-tester', name: 'Continuity Tester', description: 'Check circuit continuity', icon: CircuitBoard },
    ],
  },
  {
    name: 'Hand Tools',
    icon: Wrench,
    tools: [
      { id: 'wire-stripper', name: 'Wire Stripper', description: 'Strip insulation from cables', icon: Scissors },
      { id: 'screwdriver', name: 'Screwdriver', description: 'Fasten and unfasten screws', icon: Wrench },
      { id: 'pliers', name: 'Pliers', description: 'Grip, bend and cut wire', icon: Wrench },
      { id: 'cable-cutter', name: 'Cable Cutter', description: 'Cut cables to length', icon: ScanLine },
    ],
  },
  {
    name: 'Materials',
    icon: Cable,
    tools: [
      { id: 'cable-2.5mm', name: '2.5mm² Cable', description: 'Twin and earth cable for power circuits', icon: Cable },
      { id: 'cable-1.5mm', name: '1.5mm² Cable', description: 'Twin and earth cable for lighting', icon: Cable },
      { id: 'switch', name: 'Light Switch', description: 'Single-pole on/off switch', icon: ToggleLeft },
      { id: 'socket', name: 'Socket Outlet', description: '13A switched socket outlet', icon: Square },
      { id: 'mcb', name: 'MCB', description: 'Miniature circuit breaker', icon: ShieldCheck },
      { id: 'light-fixture', name: 'Light Fixture', description: 'Ceiling-mounted light fitting', icon: Lightbulb },
    ],
  },
];

export default function ToolsPanel({ selectedTool, onSelectTool, collapsed, onToggleCollapse }) {
  const [expandedCategories, setExpandedCategories] = useState(
    TOOL_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat.name]: true }), {})
  );
  const [search, setSearch] = useState('');

  const toggleCategory = (name) => {
    setExpandedCategories((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const filteredCategories = TOOL_CATEGORIES.map((cat) => ({
    ...cat,
    tools: cat.tools.filter(
      (t) =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.tools.length > 0);

  if (collapsed) {
    return (
      <div className="w-12 bg-white border-r border-navy-100 flex flex-col items-center py-3 gap-2">
        {TOOL_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.name}
              onClick={onToggleCollapse}
              className="p-2 rounded-lg text-navy-400 hover:text-electric-500 hover:bg-electric-50 transition-colors"
              title={cat.name}
            >
              <Icon size={18} />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-64 bg-white border-r border-navy-100 flex flex-col h-full">
      {/* Header */}
      <div className="p-3 border-b border-navy-100">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-navy-900 text-sm">Tools & Materials</h3>
          <button
            onClick={onToggleCollapse}
            className="p-1 rounded text-navy-400 hover:text-navy-600 hover:bg-navy-50 transition-colors lg:hidden"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-navy-300" />
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-navy-200 bg-navy-50 text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-1 focus:ring-electric-500 focus:border-electric-500"
          />
        </div>
      </div>

      {/* Tool list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredCategories.map((category) => {
          const CatIcon = category.icon;
          const isExpanded = expandedCategories[category.name];

          return (
            <div key={category.name}>
              <button
                onClick={() => toggleCategory(category.name)}
                className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-navy-500 uppercase tracking-wider hover:text-navy-700 transition-colors"
              >
                {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                <CatIcon size={12} />
                {category.name}
              </button>

              {isExpanded && (
                <div className="space-y-0.5 ml-1">
                  {category.tools.map((tool) => {
                    const ToolIcon = tool.icon;
                    const isSelected = selectedTool?.id === tool.id;

                    return (
                      <button
                        key={tool.id}
                        onClick={() => onSelectTool(tool)}
                        className={`w-full flex items-start gap-2.5 p-2 rounded-lg text-left transition-all duration-150 ${
                          isSelected
                            ? 'bg-electric-50 border border-electric-200 ring-1 ring-electric-500/20'
                            : 'hover:bg-navy-50 border border-transparent'
                        }`}
                      >
                        <div
                          className={`p-1.5 rounded-md flex-shrink-0 ${
                            isSelected ? 'bg-electric-500 text-white' : 'bg-navy-100 text-navy-500'
                          }`}
                        >
                          <ToolIcon size={14} />
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-medium leading-tight ${
                              isSelected ? 'text-electric-600' : 'text-navy-800'
                            }`}
                          >
                            {tool.name}
                          </p>
                          <p className="text-[10px] text-navy-400 leading-tight mt-0.5 line-clamp-1">
                            {tool.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
