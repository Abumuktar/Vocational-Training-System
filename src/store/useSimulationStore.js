import { create } from 'zustand';

const useSimulationStore = create((set) => ({
  activeSimulation: null,
  tools: [],
  selectedTool: null,
  components: [],
  connections: [],
  score: 0,
  feedback: [],
  isComplete: false,
  taskStep: 0,
  totalSteps: 0,

  startSimulation: (simulation) => set({
    activeSimulation: simulation,
    tools: simulation.tools || [],
    components: simulation.components || [],
    connections: [],
    score: 0,
    feedback: [],
    isComplete: false,
    taskStep: 0,
    totalSteps: simulation.steps?.length || 0,
  }),

  selectTool: (tool) => set({ selectedTool: tool }),

  addConnection: (connection) => set((state) => ({
    connections: [...state.connections, connection],
  })),

  removeConnection: (connectionId) => set((state) => ({
    connections: state.connections.filter((c) => c.id !== connectionId),
  })),

  advanceStep: () => set((state) => ({
    taskStep: Math.min(state.taskStep + 1, state.totalSteps),
  })),

  addFeedback: (message) => set((state) => ({
    feedback: [...state.feedback, { message, timestamp: Date.now() }],
  })),

  completeSimulation: (finalScore) => set({
    isComplete: true,
    score: finalScore,
  }),

  resetSimulation: () => set({
    activeSimulation: null,
    tools: [],
    selectedTool: null,
    components: [],
    connections: [],
    score: 0,
    feedback: [],
    isComplete: false,
    taskStep: 0,
    totalSteps: 0,
  }),
}));

export default useSimulationStore;
