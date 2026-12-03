import WelcomeCard from '../../components/dashboard/WelcomeCard';
import StatsGrid from '../../components/dashboard/StatsGrid';
import EnrolledCourses from '../../components/dashboard/EnrolledCourses';
import RecentActivity from '../../components/dashboard/RecentActivity';
import ProgressOverview from '../../components/dashboard/ProgressOverview';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeCard />
      <StatsGrid />
      <EnrolledCourses />
      <ProgressOverview />
      <RecentActivity />
    </div>
  );
}
