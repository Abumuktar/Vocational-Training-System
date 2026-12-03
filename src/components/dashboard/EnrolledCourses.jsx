import { Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const enrolled = [
  {
    id: 'electrical-installation',
    title: 'Electrical Installation',
    icon: Zap,
    progress: 15,
    nextLesson: 'Personal Protective Equipment',
    module: 'Electrical Safety',
    color: 'electric',
  },
];

export default function EnrolledCourses() {
  const navigate = useNavigate();

  if (enrolled.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-navy-500">You haven't enrolled in any courses yet.</p>
        <button
          onClick={() => navigate('/dashboard/academy')}
          className="btn-primary mt-4"
        >
          Explore Courses
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display font-bold text-navy-900">My Courses</h3>
        <button
          onClick={() => navigate('/dashboard/academy')}
          className="text-sm font-medium text-electric-500 hover:text-electric-600 inline-flex items-center gap-1"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
        {enrolled.map((course) => {
          const Icon = course.icon;
          return (
            <div
              key={course.id}
              className="card p-5 min-w-[300px] sm:min-w-[340px] flex-shrink-0 snap-start"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-electric-50 text-electric-500">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-navy-900 truncate">{course.title}</h4>
                  <p className="text-xs text-navy-500 mt-0.5">Module: {course.module}</p>
                </div>
              </div>

              {/* progress */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-navy-500">Progress</span>
                  <span className="font-semibold text-navy-700">{course.progress}%</span>
                </div>
                <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-electric-500 rounded-full transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-navy-500">
                  Next: <span className="text-navy-700 font-medium">{course.nextLesson}</span>
                </p>
                <button
                  onClick={() => navigate(`/dashboard/course/${course.id}`)}
                  className="text-sm font-semibold text-electric-500 hover:text-electric-600 inline-flex items-center gap-1"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {/* add course card */}
        <button
          onClick={() => navigate('/dashboard/academy')}
          className="card border-dashed border-2 border-navy-200 p-5 min-w-[200px] flex-shrink-0 snap-start
                     flex flex-col items-center justify-center gap-2 text-navy-400 hover:text-electric-500
                     hover:border-electric-300 transition-colors cursor-pointer"
        >
          <span className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center text-xl font-light">
            +
          </span>
          <span className="text-sm font-medium">Add Course</span>
        </button>
      </div>
    </div>
  );
}
