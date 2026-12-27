export type Category = 'Below1000' | '1000to2000' | 'Above2000' | 'Enquiry';

export interface Product {
  id: string;
  name: string;
  price: number | null;
  category: Category;
  image: string;
  useOriginalImage: boolean;
  occasionTags: string[];
}

export const CATEGORIES: { key: Category; label: string; short: string }[] = [
  { key: 'Below1000', label: 'Below ₹1,000', short: 'Under ₹1,000' },
  { key: '1000to2000', label: '₹1,000 to ₹2,000', short: '₹1,000 – ₹2,000' },
  { key: 'Above2000', label: 'Above ₹2,000', short: 'Above ₹2,000' },
  { key: 'Enquiry', label: 'On enquiry', short: 'On enquiry' },
];

export const OCCASIONS: Record<Category, string[]> = {
  Below1000: ['Birthday', 'Romantic', 'Thank You'],
  '1000to2000': ['Birthday', 'Romantic', 'Congratulations', 'Thank You', 'Anniversary'],
  Above2000: ['Anniversary', 'Bride-to-be', 'Luxurious', "Unique Valentine's Day", 'Christmas'],
  Enquiry: [],
};

const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const p = (
  name: string,
  price: number | null,
  category: Category,
  occasionTags: string[] = [],
  id = slug(name),
): Product => ({
  id,
  name,
  price,
  category,
  image: `${slug(name)}-${price ?? 'on-enquiry'}-${category}.jpg`,
  useOriginalImage: true,
  occasionTags,
});

// Product photos preserve the original backgrounds from the supplied price list.
// Identical title-and-price entries are listed once; price or style variants stay separate.
export const PRODUCTS: Product[] = [
  p('All My Heart', 2000, '1000to2000', ['Romantic']),
  p('Be Mine — White & Black Wrap', 1200, '1000to2000', ['Romantic', "Unique Valentine's Day"]),
  p('Every Year With You — Pink Roses', 1500, '1000to2000', ['Anniversary']),
  p('Bunch of Love Signature', 1500, '1000to2000'),

  p('Still You (with vase)', 1000, '1000to2000', ['Romantic']),
  p('Grateful Heart — Mini Roses', 550, 'Below1000', ['Thank You']),
  p('You Made My Day', 1499, '1000to2000', ['Birthday']),
  p('Forgive Me', 999, 'Below1000', ['Romantic'], 'forgive-me-999'),

  p('You Deserve Flowers (with vase)', 8000, 'Above2000', ['Luxurious']),
  p('Birthday Bloom', 1299, '1000to2000', ['Birthday']),
  p('Every Year With You — Blush Roses', 2000, '1000to2000', ['Anniversary']),
  p('No Reason, Just Love — Roses', 1799, '1000to2000', ['Romantic']),

  p('With All My Thanks', 1200, '1000to2000', ['Thank You']),
  p('Forever Yours', 5999, 'Above2000', ['Anniversary', 'Luxurious']),
  p('Grand Romance Sizes', null, 'Enquiry', ['Anniversary', 'Luxurious']),
  p('Be Mine — White Wrap', 1200, '1000to2000', ['Romantic', "Unique Valentine's Day"]),

  p('Still You', 1499, '1000to2000', ['Romantic'], 'still-you-1499'),
  p('A Lifetime of Us', 5999, 'Above2000', ['Anniversary', 'Luxurious']),
  p('Be Mine — Black Wrap', 1200, '1000to2000', ['Romantic', "Unique Valentine's Day"]),

  p('Grand Celebration', 8000, 'Above2000', ['Congratulations', 'Luxurious']),
  p('Princess Bouquet', 8000, 'Above2000', ['Bride-to-be', 'Luxurious']),
  p('Thinking of You', 1600, '1000to2000', ['Thank You']),
  p('Forgive Me', 1600, '1000to2000', ['Romantic'], 'forgive-me-1600'),

  p('Still You', 1600, '1000to2000', ['Romantic'], 'still-you-1600'),
  p('First Blush', 1600, '1000to2000', ['Bride-to-be']),
  p('Make a Wish', 750, 'Below1000', ['Birthday']),
  p('Bridal White', null, 'Enquiry', ['Bride-to-be']),

  p('Garden Chrysanthemum', 2000, '1000to2000', ['Thank You']),
  p('Grateful Heart — Sunflowers', 550, 'Below1000', ['Thank You']),
  p('A Lifetime of Us Basket', null, 'Enquiry', ['Anniversary', 'Luxurious']),
  p('You Deserve Flowers', 4999, 'Above2000', ['Luxurious']),

  p('Orchid Basket', 5999, 'Above2000', ['Luxurious']),
  p('Brighter Days Basket', 4999, 'Above2000', ['Congratulations']),
  p('Be Mine Basket', 2499, 'Above2000', ['Romantic', "Unique Valentine's Day"]),
  p('No Reason, Just Love — Tulips', 6000, 'Above2000', ['Romantic', 'Luxurious']),

  p('With All My Thanks Basket', 2500, 'Above2000', ['Thank You']),
  p('Every Year With You Basket', 2000, '1000to2000', ['Anniversary']),
  p('All My Heart — Heart Box', 6999, 'Above2000', ['Romantic', 'Anniversary']),

  p('Sunshine Five', 750, 'Below1000', ['Birthday']),
  p('Big Sunshine', 3000, 'Above2000', ['Birthday']),
  p('Lily & Hydrangea', 5000, 'Above2000', ['Bride-to-be', 'Luxurious']),
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((x) => [x.id, x]));
