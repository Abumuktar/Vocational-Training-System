import { Award, Download, ExternalLink, Shield, Search } from 'lucide-react';
import { useState } from 'react';

const mockCertificates = [
  // Empty for now — learner hasn't completed any course yet.
  // Uncomment below to preview earned certificates:
  // {
  //   id: 'CERT-EI-2024-001',
  //   course: 'Electrical Installation',
  //   issuedDate: '2024-12-15',
  //   level: 'Foundation',
  //   status: 'earned',
  // },
];

export default function CertificatesPage() {
  const [verifyId, setVerifyId] = useState('');
  const certificates = mockCertificates;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900">Certificates</h1>
          <p className="text-navy-500 mt-1">Your earned certificates and competency records.</p>
        </div>

        {/* Verify certificate */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text"
              placeholder="Verify certificate ID"
              value={verifyId}
              onChange={(e) => setVerifyId(e.target.value)}
              className="input-field pl-9 py-2 text-sm w-56"
            />
          </div>
          <button className="btn-secondary text-sm py-2">Verify</button>
        </div>
      </div>

      {certificates.length === 0 ? (
        /* empty state */
        <div className="card p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-50 mb-4">
            <Award className="w-10 h-10 text-accent-500" />
          </div>
          <h2 className="text-xl font-display font-bold text-navy-900">No Certificates Yet</h2>
          <p className="text-navy-500 mt-2 max-w-md mx-auto">
            Complete all modules and assessments in a vocational course to earn your digital certificate.
            Keep learning — you're making great progress!
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="/dashboard/courses" className="btn-primary text-sm">
              Continue Learning
            </a>
            <a href="/dashboard/progress" className="btn-secondary text-sm">
              View Progress
            </a>
          </div>

          {/* How it works */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { icon: Shield, title: 'Verified', desc: 'Each certificate has a unique ID for employer verification.' },
              { icon: Download, title: 'Downloadable', desc: 'Download your certificates as PDF to share or print.' },
              { icon: Award, title: 'Competency-Based', desc: 'Certificates prove practical competency, not just attendance.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="text-center">
                  <Icon className="w-6 h-6 text-electric-500 mx-auto" />
                  <h3 className="font-semibold text-navy-900 mt-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-navy-500 mt-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Certificate grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((cert) => (
            <div key={cert.id} className="card-elevated p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-500">
                    <Award className="w-6 h-6" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-navy-900">{cert.course}</h3>
                    <p className="text-xs text-navy-500 mt-0.5">Level: {cert.level}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-success-500 bg-success-50 rounded-full px-2.5 py-0.5">
                  Earned
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-navy-500">
                <span>ID: {cert.id}</span>
                <span>Issued: {new Date(cert.issuedDate).toLocaleDateString()}</span>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="btn-primary text-xs py-2 flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button className="btn-secondary text-xs py-2 flex items-center gap-1">
                  <ExternalLink className="w-3.5 h-3.5" /> View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
