import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ResultsPanel from '../../components/assessment/ResultsPanel';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state || {
    score: 75,
    totalQuestions: 10,
    correctAnswers: 7,
    timeTaken: '08:32',
    questions: [],
  };

  return (
    <div className="min-h-screen bg-navy-50 py-8 px-4">
      {/* Back link */}
      <div className="max-w-2xl mx-auto mb-6">
        <Link
          to="/dashboard/assessments"
          className="inline-flex items-center gap-1 text-sm text-navy-500 hover:text-electric-500 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Assessments
        </Link>
      </div>

      <ResultsPanel
        score={results.score}
        totalQuestions={results.totalQuestions}
        correctAnswers={results.correctAnswers}
        timeTaken={results.timeTaken}
        questions={results.questions}
        onRetry={() => navigate('/dashboard/assessment/electrical-safety')}
        onNext={() => navigate('/dashboard/courses/electrical-installation')}
      />
    </div>
  );
}
