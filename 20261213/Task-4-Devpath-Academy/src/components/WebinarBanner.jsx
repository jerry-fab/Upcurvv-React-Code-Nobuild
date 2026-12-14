import dotPattern from '../assets/bgimage/dot-pattern.svg';
import { FEATURED_WEBINAR } from '../data/siteData';
import Button from './Button';

export default function WebinarBanner() {
  return (
    <section
      className="bg-charcoal text-cream"
      style={{ backgroundImage: `url(${dotPattern})` }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-amber-warm">
            {FEATURED_WEBINAR.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            {FEATURED_WEBINAR.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/75 sm:text-base">
            {FEATURED_WEBINAR.subtitle}
          </p>
        </div>

        <Button to="/webinars" variant="amber" className="shrink-0">
          Reserve your seat
        </Button>
      </div>
    </section>
  );
}
