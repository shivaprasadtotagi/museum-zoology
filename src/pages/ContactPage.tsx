import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OrnamentalCorners } from '../components/OrnamentalFrame';
import { PageTransition } from '../components/PageTransition';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  const inputClasses =
    'w-full rounded-sm border border-walnut/50 bg-ivory px-3.5 py-2.5 font-body text-sm text-dark-wood placeholder:text-ink-muted/60 shadow-inner focus:border-brass-dark focus:outline-none';

  return (
    <PageTransition>
      <section className="wood-surface border-b-2 border-brass/50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
          />
          <p className="font-display text-xs uppercase tracking-[0.26em] text-brass-light">
            Curatorial Correspondence
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-ivory sm:text-5xl">
            Contact the Museum
          </h1>
          <div className="brass-rule my-5 max-w-xs" />
          <p className="max-w-3xl font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
            For visiting hours, academic tours, or specimen documentation
            inquiries, please update the placeholder details below with your
            department’s official contact information.
          </p>
        </div>
      </section>

      <section className="parchment-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative rounded-sm border-2 border-mahogany/70 bg-mahogany p-7 text-parchment shadow-frame">
                <OrnamentalCorners size="sm" colorClass="text-brass-light/80" />
                <h2 className="font-display text-lg font-semibold uppercase tracking-[0.14em] text-brass-light">
                  Department Address
                </h2>
                <div className="brass-rule my-4 opacity-60" />

                <ul className="space-y-5 font-body text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                    <div>
                      <p className="font-semibold text-ivory">
                        [College Name Placeholder]
                      </p>
                      <p className="text-parchment/80">
                        Department of Zoology Museum, [Building / Floor / Room],
                        [Street Address, City, State, Postal Code]
                      </p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-brass-light" />
                    <span>[zoology-museum@college.edu]</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-brass-light" />
                    <span>[+00 0000 000 000]</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
                    <div>
                      <p className="font-semibold text-ivory">Visiting Hours</p>
                      <p className="text-parchment/80">
                        [Monday – Friday: 9:30 AM – 4:30 PM]
                        <br />
                        [Closed on University & Public Holidays]
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Frontend-only Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="relative rounded-sm border-2 border-mahogany/70 bg-parchment p-7 shadow-parchment sm:p-9">
                <OrnamentalCorners size="md" colorClass="text-brass-dark/70" />

                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-olive-dark" />
                    <h2 className="font-heading text-2xl font-semibold text-dark-wood">
                      Inquiry Recorded Locally
                    </h2>
                    <p className="mx-auto mt-3 max-w-md font-body text-sm leading-relaxed text-ink-muted">
                      Thank you, <strong>{name}</strong>. Because this phase is a
                      frontend-only demonstration, no message was transmitted to a
                      server. Connect this form to your college’s mail service or
                      backend API in Phase 2.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="brass-plate mt-6 rounded-sm px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      Compose Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="font-heading text-2xl font-semibold text-dark-wood">
                        Send a Curatorial Inquiry
                      </h2>
                      <p className="mt-1 font-body text-xs text-ink-muted">
                        Demonstration form — frontend validation only (no backend
                        connected).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
                          Full Name *
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Dr. / Student Name"
                          className={inputClasses}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
                          Email Address *
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@college.edu"
                          className={inputClasses}
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
                        Subject
                      </span>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g., Laboratory visit request or specimen query"
                        className={inputClasses}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.16em] text-mahogany">
                        Message *
                      </span>
                      <textarea
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your inquiry regarding the zoological museum…"
                        className={inputClasses}
                      />
                    </label>

                    <button
                      type="submit"
                      className="brass-plate inline-flex items-center gap-2 rounded-sm px-7 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-transform hover:scale-[1.01]"
                    >
                      <Send className="h-4 w-4" />
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
