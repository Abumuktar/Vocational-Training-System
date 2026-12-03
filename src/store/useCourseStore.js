import { create } from 'zustand';

const useCourseStore = create((set, get) => ({
  enrolledCourses: [],
  currentModule: null,
  currentUnit: null,

  enrollInCourse: (courseId) => set((state) => ({
    enrolledCourses: [...state.enrolledCourses, {
      courseId,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      completedModules: [],
      completedUnits: [],
    }],
  })),

  setCurrentModule: (module) => set({ currentModule: module }),
  setCurrentUnit: (unit) => set({ currentUnit: unit }),

  completeUnit: (courseId, moduleId, unitId) => set((state) => {
    const courses = state.enrolledCourses.map((c) => {
      if (c.courseId !== courseId) return c;
      const completedUnits = [...c.completedUnits, unitId];
      return { ...c, completedUnits };
    });
    return { enrolledCourses: courses };
  }),

  isEnrolled: (courseId) => get().enrolledCourses.some((c) => c.courseId === courseId),

  getCourseProgress: (courseId) => {
    const course = get().enrolledCourses.find((c) => c.courseId === courseId);
    return course?.progress || 0;
  },
}));

export default useCourseStore;
