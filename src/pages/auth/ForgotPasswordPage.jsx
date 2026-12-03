import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, ArrowLeft, CheckCircle, Send } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-10">
        <div className="w-10 h-10 rounded-xl bg-electric-500 flex items-center justify-center">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-display font-bold text-navy-900">SkillForge</span>
      </Link>

      <div className="w-full max-w-md">
        {sent ? (
          /* Success state */
          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-success-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success-500" />
            </div>
            <h2 className="text-2xl font-display font-bold text-navy-900 mb-3">
              Check your email
            </h2>
            <p className="text-navy-500 mb-2">
              We've sent a password reset link to
            </p>
            <p className="text-navy-900 font-semibold mb-6">{email}</p>
            <p className="text-navy-400 text-sm mb-8">
              Didn't receive the email? Check your spam folder or{' '}
              <button
                onClick={() => setSent(false)}
                className="text-electric-500 hover:underline font-medium"
              >
                try another email
              </button>
            </p>
            <Link to="/login" className="btn-primary w-full">
              Back to sign in
            </Link>
          </div>
        ) : (
          /* Form state */
          <div className="card-elevated p-8">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-full bg-electric-50 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-electric-500" />
              </div>
              <h2 className="text-2xl font-display font-bold text-navy-900 mb-2">
                Forgot your password?
              </h2>
              <p className="text-navy-500 text-sm">
                Enter the email associated with your account and we'll send you a link to reset your password.
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="you@example.com"
                    className={`input-field pl-12 ${error ? 'border-red-400' : ''}`}
                    autoComplete="email"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send reset link <Send className="w-5 h-5" />
                  </span>
                )}
              </button>
            </form>

            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm text-navy-500 hover:text-navy-700 mt-6 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to sign in
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
