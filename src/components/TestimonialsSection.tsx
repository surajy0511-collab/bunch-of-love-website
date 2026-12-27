import { Eyebrow, Reveal } from './Reveal';
import { asset } from '../lib/utils';

const reviews = Array.from({ length: 17 }, (_, index) =>
  `customer-review-${String(index + 1).padStart(2, '0')}.jpg`,
);

function ReviewGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="flex w-max shrink-0 gap-5 pr-5" aria-hidden={duplicate || undefined}>
      {reviews.map((image, index) => (
        <figure
          key={image}
          className="h-[420px] w-[min(78vw,290px)] shrink-0 overflow-hidden rounded-[24px] border border-gold/25 bg-white/70 p-2 shadow-[0_18px_40px_-28px_rgba(23,18,15,0.4)]"
          data-testid={duplicate ? undefined : `customer-review-${index + 1}`}
        >
          <img
            src={asset(`images/reviews/${image}`)}
            alt={duplicate ? '' : `Customer review screenshot ${index + 1}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </figure>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:py-32" data-testid="testimonials-section">
      <Reveal className="text-center">
        <div className="flex justify-center">
          <Eyebrow>Customer Reviews</Eyebrow>
        </div>
        <h2 className="mt-6 font-serif text-4xl text-ink sm:text-5xl lg:text-6xl">
          Kind Words, <em className="text-gold-deep">Shared with Love</em>
        </h2>
      </Reveal>
      <div
        className="review-marquee-viewport mt-14"
        role="region"
        aria-label="Customer review screenshots"
        data-testid="customer-reviews-carousel"
      >
        <div className="review-marquee-track flex w-max">
          <ReviewGroup />
          <ReviewGroup duplicate />
        </div>
      </div>
    </section>
  );
}
