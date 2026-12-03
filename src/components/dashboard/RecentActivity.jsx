import { CheckCircle2, PlayCircle, Award, Zap, Clock } from 'lucide-react';

const activities = [
  {
    id: 1,
    icon: CheckCircle2,
    iconColor: 'text-success-500 bg-success-50',
    title: 'Completed Unit: Understanding Electrical Hazards',
    module: 'Electrical Safety',
    time: '2 hours ago',
  },
  {
    id: 2,
    icon: PlayCircle,
    iconColor: 'text-electric-500 bg-electric-50',
    title: 'Started Module: Electrical Tools and Equipment',
    module: 'Electrical Installation',
    time: '5 hours ago',
  },
  {
    id: 3,
    icon: Award,
    iconColor: 'text-accent-500 bg-accent-50',
    title: 'Earned Badge: First Steps',
    module: 'Achievement Unlocked',
    time: '1 day ago',
  },
  {
    id: 4,
    icon: Zap,
    iconColor: 'text-electric-500 bg-electric-50',
    title: 'Completed Simulation: Identify Electrical Tools',
    module: 'Tools and Equipment',
    time: '2 days ago',
  },
  {
    id: 5,
    icon: CheckCircle2,
    iconColor: 'text-success-500 bg-success-50',
    title: 'Completed Unit: Safety Regulations and Standards',
    module: 'Electrical Safety',
    time: '3 days ago',
  },
];

export default function RecentActivity() {
  return (
    <div>
      <h3 className="text-lg font-display font-bold text-navy-900 mb-4">Recent Activity</h3>

      <div className="card divide-y divide-navy-100">
        {activities.map((a) => {
          const Icon = a.icon;
          return (
            <div key={a.id} className="flex items-start gap-3 p-4">
              <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0 ${a.iconColor}`}>
                <Icon className="w-4 h-4" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-navy-900">{a.title}</p>
                <p className="text-xs text-navy-500 mt-0.5">{a.module}</p>
              </div>
              <span className="text-xs text-navy-400 whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                <Clock className="w-3 h-3" />
                {a.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
