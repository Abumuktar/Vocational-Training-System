import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock, ChevronLeft, ChevronRight, CheckCircle2,
  AlertTriangle, Flag, BookOpen
} from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    question: 'What is the standard domestic supply voltage in Nigeria?',
    options: ['110V', '220V', '230V', '415V'],
    correct: 2,
    competency: 'Electrical Safety',
  },
  {
    id: 2,
    question: 'Which colour identifies the Live conductor in modern wiring?',
    options: ['Blue', 'Brown', 'Green and Yellow', 'Black'],
    correct: 1,
    competency: 'Conductors and Cables',
  },
  {
    id: 3,
    question: 'What does MCB stand for?',
    options: ['Main Circuit Board', 'Miniature Circuit Breaker', 'Multi-Core Busbar', 'Maximum Current Bridge'],
    correct: 1,
    competency: 'Distribution Boards',
  },
  {
    id: 4,
    question: 'Which tool is used to check if a circuit is live?',
    options: ['Pliers', 'Screwdriver', 'Voltage tester', 'Wire stripper'],
    correct: 2,
    competency: 'Electrical Tools',
  },
  {
    id: 5,
    question: 'In a lighting circuit, the switch must interrupt which conductor?',
    options: ['Neutral', 'Earth', 'Live', 'All of them'],
    correct: 2,
    competency: 'Circuit Connections',
  },
  {
    id: 6,
    question: 'What is the purpose of an RCD?',
    options: [
      'Protect against overcurrent',
      'Detect earth faults and disconnect supply',
      'Regulate voltage',
      'Measure power consumption',
    ],
    correct: 1,
    competency: 'Distribution Boards',
  },
  {
    id: 7,
    question: 'Which cable size is typically used for domestic lighting circuits?',
    options: ['1.0mm²', '1.5mm²', '2.5mm²', '4.0mm²'],
    correct: 1,
    competency: 'Conductors and Cables',
  },
  {
    id: 8,
    question: 'What must you do before working on any electrical circuit?',
    options: ['Wear gloves', 'Isolate the supply', 'Open windows', 'Call a supervisor'],
    correct: 1,
    competency: 'Electrical Safety',
  },
  {
    id: 9,
    question: 'A ring main circuit is typically protected by what rating MCB?',
    options: ['6A', '16A', '32A', '40A'],
    correct: 2,
    competency: 'Domestic Wiring',
  },
  {
    id: 10,
    question: 'What instrument measures resistance in Ohms?',
    options: ['Ammeter', 'Voltmeter', 'Multimeter', 'Wattmeter'],
    correct: 2,
    competency: 'Electrical Tools',
  },
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const q = QUESTIONS[currentQuestion];
  const answeredCount = Object.keys(answers).length;

  const selectAnswer = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optionIndex }));
  };

  const toggleFlag = () => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(q.id)) next.delete(q.id);
      else next.add(q.id);
      return next;
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    // Calculate results
    let correct = 0;
    const questionResults = QUESTIONS.map((question) => {
      const isCorrect = answers[question.id] === question.correct;
      if (isCorrect) correct++;
      return {
        question: question.question,
        correct: isCorrect,
        correctAnswer: question.options[question.correct],
        userAnswer: answers[question.id] !== undefined ? question.options[answers[question.id]] : 'Not answered',
        competency: question.competency,
      };
    });
    const score = Math.round((correct / QUESTIONS.length) * 100);

    navigate('/dashboard/results', {
      state: {
        score,
        totalQuestions: QUESTIONS.length,
        correctAnswers: correct,
        timeTaken: `${String(15 - minutes).padStart(2, '0')}:${String(60 - seconds).padStart(2, '0')}`,
        questions: questionResults,
      },
    });
  };

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Top bar */}
      <div className="bg-white border-b border-navy-100 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={18} className="text-electric-500" />
            <div>
              <h1 className="text-sm font-semibold text-navy-900">Electrical Safety Assessment</h1>
              <p className="text-[10px] text-navy-400">Module 1 · 10 Questions</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Timer */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono font-semibold ${
                timeLeft < 120 ? 'bg-red-50 text-red-600' : 'bg-navy-100 text-navy-700'
              }`}
            >
              <Clock size={14} />
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            {/* Progress */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs text-navy-500">
                {answeredCount}/{QUESTIONS.length} answered
              </span>
              <div className="w-20 h-1.5 bg-navy-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-electric-500 rounded-full transition-all"
                  style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_200px] gap-6">
          {/* Question area */}
          <div className="card p-6">
            {/* Question header */}
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-0.5 bg-electric-50 text-electric-600 text-xs font-semibold rounded-full">
                Question {currentQuestion + 1} of {QUESTIONS.length}
              </span>
              <button
                onClick={toggleFlag}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                  flagged.has(q.id)
                    ? 'bg-accent-100 text-accent-700'
                    : 'bg-navy-50 text-navy-400 hover:text-accent-500'
                }`}
              >
                <Flag size={12} />
                {flagged.has(q.id) ? 'Flagged' : 'Flag'}
              </button>
            </div>

            {/* Question text */}
            <h2 className="text-lg font-semibold text-navy-900 mb-1">{q.question}</h2>
            <p className="text-xs text-navy-400 mb-6">Competency: {q.competency}</p>

            {/* Options */}
            <div className="space-y-3">
              {q.options.map((option, i) => {
                const isSelected = answers[q.id] === i;
                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(i)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-electric-500 bg-electric-50 ring-1 ring-electric-500/20'
                        : 'border-navy-200 hover:border-electric-300 hover:bg-navy-50'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isSelected
                          ? 'bg-electric-500 text-white'
                          : 'bg-navy-100 text-navy-500'
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className={`text-sm ${isSelected ? 'text-electric-700 font-medium' : 'text-navy-700'}`}>
                      {option}
                    </span>
                    {isSelected && <CheckCircle2 size={18} className="ml-auto text-electric-500" />}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-navy-100">
              <button
                onClick={() => setCurrentQuestion((c) => Math.max(0, c - 1))}
                disabled={currentQuestion === 0}
                className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-navy-600 bg-navy-100 rounded-xl hover:bg-navy-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {currentQuestion < QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestion((c) => c + 1)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-electric-500 rounded-xl hover:bg-electric-600 transition-colors"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-success-500 rounded-xl hover:bg-success-600 transition-colors"
                >
                  <CheckCircle2 size={16} />
                  Submit Assessment
                </button>
              )}
            </div>
          </div>

          {/* Question navigator sidebar */}
          <div className="card p-4 h-fit lg:sticky lg:top-20">
            <h3 className="text-xs font-semibold text-navy-500 uppercase mb-3">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              {QUESTIONS.map((question, i) => {
                const isAnswered = answers[question.id] !== undefined;
                const isCurrent = i === currentQuestion;
                const isFlagged = flagged.has(question.id);
                return (
                  <button
                    key={question.id}
                    onClick={() => setCurrentQuestion(i)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all relative ${
                      isCurrent
                        ? 'bg-electric-500 text-white ring-2 ring-electric-300'
                        : isAnswered
                        ? 'bg-success-100 text-success-700'
                        : 'bg-navy-100 text-navy-500 hover:bg-navy-200'
                    }`}
                  >
                    {i + 1}
                    {isFlagged && (
                      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-navy-100 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] text-navy-500">
                <div className="w-3 h-3 rounded bg-success-100" />
                Answered ({answeredCount})
              </div>
              <div className="flex items-center gap-2 text-[10px] text-navy-500">
                <div className="w-3 h-3 rounded bg-navy-100" />
                Unanswered ({QUESTIONS.length - answeredCount})
              </div>
              <div className="flex items-center gap-2 text-[10px] text-navy-500">
                <div className="w-3 h-3 rounded bg-accent-500" />
                Flagged ({flagged.size})
              </div>
            </div>

            {answeredCount === QUESTIONS.length && (
              <button
                onClick={handleSubmit}
                className="w-full mt-4 py-2 text-xs font-semibold text-white bg-success-500 rounded-lg hover:bg-success-600 transition-colors"
              >
                Submit All
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
