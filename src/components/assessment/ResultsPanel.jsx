import { CheckCircle2, XCircle, Clock, Target, ArrowRight, RotateCcw, TrendingUp } from 'lucide-react';

function CircularProgress({ score, size = 120, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  const passed = score >= 70;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={passed ? '#16A34A' : '#ef4444'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-bold ${passed ? 'text-success-600' : 'text-red-600'}`}>
          {score}%
        </span>
        <span className={`text-[10px] font-medium ${passed ? 'text-success-500' : 'text-red-500'}`}>
          {passed ? 'PASSED' : 'NOT PASSED'}
        </span>
      </div>
    </div>
  );
}

export default function ResultsPanel({
  score = 75,
  totalQuestions = 10,
  correctAnswers = 7,
  timeTaken = '08:32',
  questions = [],
  competencies = [],
  onRetry,
  onNext,
}) {
  const passed = score >= 70;

  const defaultCompetencies = competencies.length > 0 ? competencies : [
    { name: 'Electrical Safety', score: 90 },
    { name: 'Tool Identification', score: 85 },
    { name: 'Circuit Connections', score: 70 },
    { name: 'Fault Diagnosis', score: 60 },
  ];

  const recommendations = passed
    ? [
        'Excellent work on electrical safety fundamentals',
        'Review circuit connection principles for stronger foundations',
        'Proceed to the next module to continue building your skills',
      ]
    : [
        'Review the lesson on electrical safety principles',
        'Practice identifying tools in the simulation lab',
        'Re-read the section on circuit diagram symbols',
        'Attempt the assessment again when you feel ready',
      ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className={`text-center p-6 rounded-2xl mb-6 ${passed ? 'bg-success-50' : 'bg-red-50'}`}>
        <CircularProgress score={score} />
        <h2 className={`text-xl font-bold mt-4 ${passed ? 'text-success-700' : 'text-red-700'}`}>
          {passed ? 'Well Done!' : 'Keep Practising!'}
        </h2>
        <p className="text-sm text-navy-500 mt-1">
          {passed
            ? 'You have demonstrated competency in this module.'
            : 'You need 70% to pass. Review the material and try again.'}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Target size={14} className="text-electric-500" />
          </div>
          <p className="text-lg font-bold text-navy-900">{correctAnswers}/{totalQuestions}</p>
          <p className="text-[10px] text-navy-400">Correct Answers</p>
        </div>
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock size={14} className="text-accent-500" />
          </div>
          <p className="text-lg font-bold text-navy-900">{timeTaken}</p>
          <p className="text-[10px] text-navy-400">Time Taken</p>
        </div>
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp size={14} className="text-success-500" />
          </div>
          <p className="text-lg font-bold text-navy-900">{score}%</p>
          <p className="text-[10px] text-navy-400">Overall Score</p>
        </div>
      </div>

      {/* Question breakdown */}
      {questions.length > 0 && (
        <div className="card p-4 mb-6">
          <h3 className="text-sm font-semibold text-navy-900 mb-3">Question Breakdown</h3>
          <div className="space-y-2">
            {questions.map((q, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 p-2.5 rounded-lg ${
                  q.correct ? 'bg-success-50' : 'bg-red-50'
                }`}
              >
                {q.correct ? (
                  <CheckCircle2 size={16} className="text-success-500 flex-shrink-0" />
                ) : (
                  <XCircle size={16} className="text-red-500 flex-shrink-0" />
                )}
                <span className="text-xs text-navy-700 flex-1">{q.question}</span>
                {!q.correct && (
                  <span className="text-[10px] text-red-500 flex-shrink-0">
                    Correct: {q.correctAnswer}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Competency areas */}
      <div className="card p-4 mb-6">
        <h3 className="text-sm font-semibold text-navy-900 mb-3">Competency Areas</h3>
        <div className="space-y-3">
          {defaultCompetencies.map((comp) => (
            <div key={comp.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-navy-600">{comp.name}</span>
                <span className={`text-xs font-semibold ${comp.score >= 70 ? 'text-success-600' : 'text-red-500'}`}>
                  {comp.score}%
                </span>
              </div>
              <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    comp.score >= 70 ? 'bg-success-500' : 'bg-red-400'
                  }`}
                  style={{ width: `${comp.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="card p-4 mb-6">
        <h3 className="text-sm font-semibold text-navy-900 mb-3">Recommendations</h3>
        <ul className="space-y-2">
          {recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-navy-600">
              <ArrowRight size={12} className="text-electric-500 flex-shrink-0 mt-0.5" />
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-3">
        <button onClick={onRetry} className="btn-secondary text-sm">
          <RotateCcw size={14} className="mr-2" />
          Retry Assessment
        </button>
        {passed && (
          <button onClick={onNext} className="btn-primary text-sm">
            Next Module
            <ArrowRight size={14} className="ml-2" />
          </button>
        )}
      </div>
    </div>
  );
}
