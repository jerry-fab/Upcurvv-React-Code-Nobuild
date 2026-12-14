import instructorImg from '../assets/coverimg/instructor.svg';
import PageHeader from '../components/PageHeader';
import { BELIEFS, INSTRUCTOR_TIMELINE, PARTNERS } from '../data/siteData';

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="// 04 · ABOUT"
        title="Teaching developers how systems actually work — and how hiring actually works."
        subtitle="DevPath Academy was built to bridge the gap between college coursework and production engineering."
      />

      {/* Instructor Bio & Timeline */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-12">
        <div className="rounded-2xl border border-border-warm bg-white p-6 lg:col-span-5">
          <img
            src={instructorImg}
            alt="Lead Mentor at DevPath Academy"
            className="w-full rounded-xl object-cover"
          />
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">
            Karthik Raman
          </h2>
          <p className="font-mono text-xs text-terracotta">
            FOUNDER &amp; LEAD MENTOR
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Full-stack engineer and educator focused on helping students build
            real Node, MongoDB, and React projects without drowning in tutorial
            hell.
          </p>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {INSTRUCTOR_TIMELINE.map((item) => (
            <div
              key={item.period}
              className="rounded-2xl border border-border-warm bg-white p-6"
            >
              <p className="font-mono text-xs font-medium text-terracotta">
                {item.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                {item.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Believe */}
      <section className="border-y border-border-warm bg-sand">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            What we believe
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {BELIEFS.map((item) => (
              <div key={item.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Partners */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-ink">
          Campus sessions &amp; partners
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNERS.map((partner) => (
            <div
              key={partner}
              className="rounded-2xl border border-border-warm bg-white p-6"
            >
              <p className="font-mono text-xs text-terracotta">CAMPUS PARTNER</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">
                {partner}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
