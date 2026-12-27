import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { DeferredAutoplayVideo } from '../components/DeferredAutoplayVideo';
import { ProductCard } from '../components/ProductCard';
import { Eyebrow, Reveal } from '../components/Reveal';
import { PRODUCTS } from '../data/products';
import { asset } from '../lib/utils';

const exoticProductIds = new Set([
  'you-deserve-flowers',
  'orchid-basket',
  'no-reason-just-love-tulips',
  'lily-and-hydrangea',
]);

const exoticBouquets = PRODUCTS.filter((product) => exoticProductIds.has(product.id));

export default function ExoticBouquets() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Exotic Bouquets | Bunch of Love';
  }, []);

  return (
    <>
      <section className="bg-ink px-5 pb-16 pt-32 text-ivory sm:px-8 sm:pb-20 sm:pt-40" data-testid="exotic-bouquets-hero">
        <Reveal className="mx-auto max-w-[1180px]">
          <Eyebrow light>Exotic Collection</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Distinctive blooms.
            <br />
            <em className="text-gold-light">Unforgettable presence.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
            Discover expressive orchids, sculptural lilies, and seasonal statement bouquets, thoughtfully arranged by hand.
          </p>
        </Reveal>
      </section>

      <section className="bg-ivory py-14 sm:py-20" aria-labelledby="exotic-featured-title" data-testid="exotic-featured-section">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-14">
          <div className="overflow-hidden bg-ink md:col-span-7">
            <DeferredAutoplayVideo
              ariaLabel="A featured handcrafted exotic bouquet"
              className="exotic-bouquet-video aspect-[3/2] w-full object-cover"
              testId="exotic-bouquet-video"
              poster={asset('images/hero/exotic-bouquet-poster.jpg')}
              src={asset('videos/exotic-bouquet-showcase.mp4')}
            />
          </div>
          <Reveal className="md:col-span-5">
            <Eyebrow>Featured creation</Eyebrow>
            <h2 id="exotic-featured-title" className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
              A signature arrangement, in motion.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-ink/70 sm:text-base">
              A closer look at one of our most distinctive creations, where lush blooms, expressive colour, and thoughtful finishing
              details come together.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="exotic-collection" className="bg-white/50 pb-20 pt-10 lg:pb-28" aria-labelledby="exotic-collection-title" data-testid="exotic-collection-section">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>The Exotic Collection</Eyebrow>
              <h2 id="exotic-collection-title" className="mt-4 font-serif text-4xl leading-none text-ink sm:text-5xl">
                Uncommon blooms, artfully gathered
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/70">
              Explore standout orchid, lily, and tulip designs from our handcrafted collection.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-9" data-testid="exotic-collection-grid">
            {exoticBouquets.map((product, index) => (
              <motion.div
                key={product.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
