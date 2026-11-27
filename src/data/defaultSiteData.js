export const DEFAULT_SITE_SETTINGS = {
  id: 1,
  shop_name: 'Varahi Fashion',
  tagline: 'Stitch • Style • Shine',
  shop_description:
    'A luxury Indian designer boutique and bespoke tailoring studio crafted around timeless elegance, fine handwork, and a personalised fit.',
  hero_heading: 'Elegance in Every Stitch.',
  hero_subheading:
    'Crafting beautiful outfits with timeless elegance, personalised designs and a perfect fit.',
  story_heading: 'Not Just Stitched. Made for You.',
  story_body_primary:
    'At Varahi Fashion, every silhouette begins with a thoughtful consultation. From sculpting delicate necklines and sleeve proportions to refining every dart around your posture, our atelier treats bespoke tailoring as an intimate art.',
  story_body_secondary:
    'Guided by uncompromising attention to detail, breathable cotton-silk linings, graceful finishing, and designs tailored exclusively around your comfort and individual style, every outfit feels effortlessly yours from the very first drape.',
  phone_display: '+91 90000 00000 (Placeholder)',
  whatsapp_number: '919000000000',
  whatsapp_message:
    'Hello Varahi Fashion! I would like to enquire about your bespoke stitching and boutique tailoring services.',
  shop_address: 'Shop No. [XX], Heritage Boutique Arcade, Main Road, [City] — [Pin Code] (Placeholder)',
  maps_placeholder_note:
    'Verified Google Maps boutique pin will appear here once exact shop coordinates are added in Admin.',
  maps_embed_url: '',
  business_hours: 'Mon – Sat: 10:00 AM – 8:00 PM • Sunday: By Prior Appointment',
};

export const DEFAULT_SERVICES = [
  {
    id: 'svc-designer-blouse',
    title: 'Designer Blouse Stitching',
    slug: 'designer-blouse-stitching',
    description:
      'Architectural necklines, padded princess-cut contours, statement sleeves, and custom back tassels crafted to elevate every saree.',
    price_label: 'Starting ₹1,250',
    image_url: '/images/design-designer-blouse.jpg',
    icon_name: 'Scissors',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'svc-bridal-wear',
    title: 'Bridal & Wedding Wear',
    slug: 'bridal-wedding-wear',
    description:
      'Heirloom bridal trousseau blouses, custom lehenga cholis, and coordinated reception ensembles tailored across dedicated fitting trials.',
    price_label: 'Starting ₹4,500',
    image_url: '/images/design-bridal-blouse.jpg',
    icon_name: 'Crown',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'svc-custom-tailoring',
    title: 'Custom Tailoring',
    slug: 'custom-tailoring',
    description:
      'Bespoke patterns drafted from your individual measurements for silhouettes that drape cleanly, flatter naturally, and move with ease.',
    price_label: 'Custom Quote',
    image_url: '/images/design-custom-tailoring.jpg',
    icon_name: 'Ruler',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'svc-aari-embroidery',
    title: 'Aari & Embroidery Work',
    slug: 'aari-embroidery-work',
    description:
      'Intricate hand-worked zardosi, antique kasab, cutdana, pearl accents, and delicate lotus motifs executed on wooden frames.',
    price_label: 'Starting ₹2,800',
    image_url: '/images/design-aari-detail.jpg',
    icon_name: 'Sparkles',
    sort_order: 4,
    is_active: true,
  },
  {
    id: 'svc-chudidar-salwar',
    title: 'Chudidar & Salwar Stitching',
    slug: 'chudidar-salwar-stitching',
    description:
      'Graceful Anarkalis, festive straight kurtas, patiala salwars, and finely finished chudidar sets with breathable silk-cotton linings.',
    price_label: 'Starting ₹1,400',
    image_url: '/images/design-chudidar.jpg',
    icon_name: 'Gem',
    sort_order: 5,
    is_active: true,
  },
  {
    id: 'svc-alterations',
    title: 'Alterations & Perfect Fitting',
    slug: 'alterations-perfect-fitting',
    description:
      'Precision resizing, blouse margin adjustments, fall-pico finishing, and heirloom outfit restoration with invisible seamwork.',
    price_label: 'Starting ₹450',
    image_url: '/images/brand-story.jpg',
    icon_name: 'CheckCircle2',
    sort_order: 6,
    is_active: true,
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Designer Blouse Collections',
  'Bridal Blouse Designs',
  'Saree Styling',
  'Traditional Outfits',
  'Embroidery Details',
  'Custom Tailoring Inspiration',
];

export const DEFAULT_GALLERY = [
  {
    id: 'gal-1',
    title: 'Royal Zari Banarasi Ensemble',
    caption: 'Deep wine Banarasi drape paired with an antique-gold high-collar embroidered blouse.',
    category: 'Saree Styling',
    image_url: '/images/hero-editorial.jpg',
    aspect: 'landscape',
    sort_order: 1,
  },
  {
    id: 'gal-2',
    title: 'Velvet Zardosi Bridal Blouse',
    caption: 'Hand-embroidered wine velvet bridal blouse finished with golden floral motifs and delicate latkans.',
    category: 'Bridal Blouse Designs',
    image_url: '/images/design-bridal-blouse.jpg',
    aspect: 'portrait',
    sort_order: 2,
  },
  {
    id: 'gal-3',
    title: 'Plum Silk Statement Puff Sleeve',
    caption: 'Rich plum-burgundy raw silk blouse with zari puff sleeves and subtle mirror-work neckline.',
    category: 'Designer Blouse Collections',
    image_url: '/images/design-designer-blouse.jpg',
    aspect: 'portrait',
    sort_order: 3,
  },
  {
    id: 'gal-4',
    title: 'Champagne Tissue & Burgundy Boat-Neck',
    caption: 'Ivory champagne tissue saree styled with a tailored boat-neck burgundy silk blouse and gold piping.',
    category: 'Saree Styling',
    image_url: '/images/design-saree-styling.jpg',
    aspect: 'portrait',
    sort_order: 4,
  },
  {
    id: 'gal-5',
    title: 'Heirloom Lotus Aari Detail',
    caption: 'Macro view of hand-crafted antique zari, pearl, and lotus vine aari needlework on silk.',
    category: 'Embroidery Details',
    image_url: '/images/design-aari-detail.jpg',
    aspect: 'square',
    sort_order: 5,
  },
  {
    id: 'gal-6',
    title: 'Ivory & Wine Silk Anarkali',
    caption: 'Bespoke floor-length champagne-ivory silk Anarkali chudidar with wine zari border dupatta.',
    category: 'Traditional Outfits',
    image_url: '/images/design-chudidar.jpg',
    aspect: 'portrait',
    sort_order: 6,
  },
  {
    id: 'gal-7',
    title: 'The Bespoke Atelier Drape',
    caption: 'Custom mannequin draping in Kanjeevaram silk and champagne tissue inside the Varahi Fashion studio.',
    category: 'Custom Tailoring Inspiration',
    image_url: '/images/design-custom-tailoring.jpg',
    aspect: 'landscape',
    sort_order: 7,
  },
  {
    id: 'gal-8',
    title: 'Hand-Guided Zari Craftsmanship',
    caption: 'Precision hand embroidery and tailored finishing touches before final garment pressing.',
    category: 'Embroidery Details',
    image_url: '/images/brand-story.jpg',
    aspect: 'square',
    sort_order: 8,
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    id: 'test-1',
    author_name: 'Sample Client — Bridal Trousseau',
    occasion: 'Sample Bridal Blouse & Saree Styling',
    quote:
      'Sample preview quote: My bridal blouses felt weightless through every ceremony, with an immaculate neckline fit and handwork that complemented my Kanjeevaram weaves.',
    rating: 5,
    is_sample: true,
    sort_order: 1,
  },
  {
    id: 'test-2',
    author_name: 'Sample Client — Festive Bespoke',
    occasion: 'Sample Designer Blouse & Chudidar',
    quote:
      'Sample preview quote: Every inner seam was finished so cleanly and the sleeve proportions were tailored thoughtfully around my comfort.',
    rating: 5,
    is_sample: true,
    sort_order: 2,
  },
  {
    id: 'test-3',
    author_name: 'Sample Client — Custom Tailoring',
    occasion: 'Sample Aari Embroidery & Alterations',
    quote:
      'Sample preview quote: From suggesting the ideal zari shade to delivering on schedule before our family celebration, the personal attention stood out.',
    rating: 5,
    is_sample: true,
    sort_order: 3,
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: 'Customised Designs',
    description:
      'Every neckline, sleeve silhouette, and embroidery placement is thoughtfully sketched around your saree or ensemble.',
    icon: 'Palette',
  },
  {
    title: 'Perfect Fitting',
    description:
      'Individual pattern drafting and attentive trial fittings ensure balanced shoulder lines, smooth contours, and zero pinching.',
    icon: 'Ruler',
  },
  {
    title: 'Quality Stitching',
    description:
      'Reinforced seams, pure cotton-silk linings, concealed hooks, and generous alteration margins built to last for years.',
    icon: 'Award',
  },
  {
    title: 'Personal Attention',
    description:
      'Dedicated one-on-one consultations to understand your occasion, comfort preferences, and fabric drape.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Elegant Finishing',
    description:
      'Hand-hemmed edges, custom piping, delicate tassels, and steam-pressed presentation ready for your special day.',
    icon: 'Sparkles',
  },
];

export function buildWhatsAppUrl(rawNumber, message) {
  const digits = (rawNumber || '').replace(/\D/g, '') || '919000000000';
  const encoded = encodeURIComponent(
    message ||
      'Hello Varahi Fashion! I would like to enquire about your bespoke stitching services.'
  );
  return `https://wa.me/${digits}?text=${encoded}`;
}
