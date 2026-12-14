import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import checkIcon from '../assets/icons/check.svg';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import TrackCard from '../components/TrackCard';
import {
  ACCELERATOR_WEEKS,
  COURSE_INCLUDES,
  TRACKS,
} from '../data/siteData';

const CATEGORIES = ['All', 'Backend', 'Database', 'Frontend', 'Career'];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('track') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [enrolledCourse, setEnrolledCourse] = useState(null);

  const visibleTracks =
    activeCategory === 'All'
      ? TRACKS
      : TRACKS.filter((t) => t.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSearchParams(category === 'All' ? {} : { track: category });
  };

  return (
    <div>
      <PageHeader
        eyebrow="// 02 · COURSES"
        title="Structured tracks built for real-world developer roles."
        subtitle="Pick a single skill track or follow the full-stack roadmap from backend routes to your first offer."
      />

      {/* Category Filter Tabs */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Course categories"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-ink text-cream'
                    : 'border border-border-warm bg-white text-muted hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Enrollment confirmation banner */}
        {enrolledCourse && (
          <div className="mt-6 flex items-center justify-between rounded-xl border border-terracotta/30 bg-terracotta/10 px-5 py-3 text-sm text-ink">
            <span>
              Selected <strong>{enrolledCourse.title}</strong> ({enrolledCourse.price}) — head to{' '}
              <a href="/contact" className="font-semibold text-terracotta underline">
                Contact
              </a>{' '}
              or register in our next webinar to complete enrollment.
            </span>
            <button
              type="button"
              onClick={() => setEnrolledCourse(null)}
              className="ml-4 text-xs font-semibold text-muted hover:text-ink"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Course Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              showMeta
              onEnroll={setEnrolledCourse}
            />
          ))}
        </div>
      </section>

      {/* Elite Job Accelerator */}
      <section className="border-y border-border-warm bg-charcoal text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-amber-warm">
                30-DAY MENTORSHIP
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Elite Job Accelerator
              </h2>
              <p className="mt-2 max-w-xl text-sm text-cream/75">
                A focused 4-week sprint for final-year students and freshers ready
                to convert skills into interviews.
              </p>
            </div>
            <Button to="/contact" variant="amber">
              Apply for mentorship
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACCELERATOR_WEEKS.map((item) => (
              <div
                key={item.week}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="font-mono text-xs text-amber-warm">{item.week}</p>
                <h3 className="mt-2 font-display text-lg font-bold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Every Course Includes */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-ink">
          Every course includes
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_INCLUDES.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-border-warm bg-white p-4 text-sm font-medium text-ink"
            >
              <img src={checkIcon} alt="" className="h-5 w-5 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
