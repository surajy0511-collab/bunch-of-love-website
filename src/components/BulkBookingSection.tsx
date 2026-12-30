import { MESSAGES, openWhatsApp } from '../lib/utils';
import { Eyebrow, Reveal } from './Reveal';

export function BulkBookingSection() {
  return (
    <section id="bulk" className="bg-beige py-24 lg:py-32" data-testid="bulk-booking-section">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 md:grid-cols-12">
        <Reveal className="md:col-span-12">
          <Eyebrow>Bulk Bookings</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Flowers for Every <em className="text-gold-deep">Grand</em> Occasion
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
            Planning a wedding, corporate event, celebration, or special gathering? Bunch of Love offers bulk flower bookings for your
            floral requirements.
          </p>
          <button onClick={() => openWhatsApp(MESSAGES.bulk)} className="btn-primary mt-10" data-testid="bulk-booking-whatsapp-btn">
            Enquire for Bulk Bookings
          </button>
        </Reveal>
      </div>
    </section>
  );
}
