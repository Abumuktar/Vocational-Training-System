import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Page header */}
      <div className="gradient-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-navy-200 max-w-2xl mx-auto leading-relaxed">
            Have a question about our platform? Want to discuss institutional licensing? We&#39;d
            love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="text-center py-16 px-6 rounded-2xl border border-success-200 bg-success-50">
                <CheckCircle className="w-16 h-16 text-success-500 mx-auto mb-4" />
                <h3 className="font-display text-xl font-bold text-navy-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-navy-600">
                  Thank you for reaching out. We&#39;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary mt-6"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Your full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="you@example.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-navy-700 mb-2">
                    Subject
                  </label>
                  <select id="subject" required className="input-field">
                    <option value="">Select a subject</option>
                    <option value="general">General Enquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="institutional">Institutional Licensing</option>
                    <option value="partnership">Partnership</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary">
                  <Send className="mr-2 w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-electric-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">Email</p>
                    <p className="text-sm text-navy-500">hello@skillforge.ng</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-electric-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">Phone</p>
                    <p className="text-sm text-navy-500">+234 800 000 0000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-electric-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">Address</p>
                    <p className="text-sm text-navy-500">Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business hours */}
            <div className="p-6 rounded-2xl bg-navy-50 border border-navy-100">
              <h4 className="font-semibold text-navy-900 mb-3">Business Hours</h4>
              <div className="space-y-2 text-sm text-navy-600">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-medium">8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">9:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-navy-400">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
