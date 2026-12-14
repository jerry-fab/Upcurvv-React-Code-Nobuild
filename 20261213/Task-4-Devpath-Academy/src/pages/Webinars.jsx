import { useState } from 'react';
import checkIcon from '../assets/icons/check.svg';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { FEATURED_WEBINAR, PAST_PROGRAMS } from '../data/siteData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  college: '',
  year: 'Final Year',
};

export default function Webinars() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="// 03 · WEBINARS"
        title={FEATURED_WEBINAR.title}
        subtitle={FEATURED_WEBINAR.subtitle}
      />

      {/* Event Details + Registration Form */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <div className="rounded-2xl border border-border-warm bg-sand p-6">
            <p className="font-mono text-xs font-medium text-terracotta">
              UPCOMING LIVE SESSION
            </p>
            <p className="mt-2 font-display text-xl font-bold text-ink">
              {FEATURED_WEBINAR.date}
            </p>
            <p className="mt-1 text-sm text-muted">{FEATURED_WEBINAR.time}</p>
          </div>

          <div className="rounded-2xl border border-border-warm bg-white p-6">
            <h2 className="font-display text-xl font-bold text-ink">
              What you&apos;ll take away
            </h2>
            <ul className="mt-4 space-y-3">
              {FEATURED_WEBINAR.takeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                >
                  <img src={checkIcon} alt="" className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reserve Your Seat Form */}
        <div className="rounded-2xl border border-border-warm bg-white p-6 sm:p-8 lg:col-span-2">
          <h2 className="font-display text-2xl font-bold text-ink">
            Reserve your seat
          </h2>
          <p className="mt-1 text-sm text-muted">
            Free entry · Join link sent to your email.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 p-5 text-sm text-ink">
              <p className="font-semibold text-terracotta">Seat reserved!</p>
              <p className="mt-1 text-muted">
                Thanks, <strong>{form.fullName}</strong>. We&apos;ve saved your
                spot for {FEATURED_WEBINAR.date} and will send details to{' '}
                <strong>{form.email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setSubmitted(false);
                }}
                className="mt-4 text-xs font-semibold text-terracotta underline"
              >
                Register another attendee
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-ink">
                  Full name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Aarav Sharma"
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="aarav@college.edu"
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  College / Organization
                </label>
                <input
                  type="text"
                  name="college"
                  required
                  value={form.college}
                  onChange={handleChange}
                  placeholder="SRM Institute of Science & Technology"
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  Current year / role
                </label>
                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                >
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                  <option>Graduate / Career Switcher</option>
                </select>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Register for free
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* Past Programs */}
      <section className="border-t border-border-warm bg-sand/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold text-ink">
            Past programs
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PAST_PROGRAMS.map((program) => (
              <div
                key={program.title}
                className="rounded-2xl border border-border-warm bg-white p-6"
              >
                <p className="font-mono text-xs font-medium text-terracotta">
                  {program.tag}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">
                  {program.title}
                </h3>
                <p className="mt-2 text-xs text-muted">{program.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
