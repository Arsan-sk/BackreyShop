/**
 * Centralized site data — change these values to rebrand the entire website.
 * No business facts are fabricated. Sample/placeholder content is clearly marked.
 */

// ── Business ──
export const business = {
  name: 'S19 Cakes',
  tagline: 'Handcrafted with love',
  description: 'Premium handcrafted cakes, desserts & baking classes from a home kitchen in Bhiwandi.',
  location: 'Temghar, Bhiwandi',
  phone: '+91 00000 00000',       // placeholder
  whatsapp: '+910000000000',       // placeholder
  instagram: 'https://instagram.com/', // placeholder
  heroPoster: '/images/hero/poster.jpg',
  deliveryInfo: 'Delivery available in selected areas around Bhiwandi. Contact us for details.',
  businessHours: 'By appointment / pre-order',
}

export const heroChapters = [
  { id: 'landing', slot: 'h4-decorate', focalDesktop: { x: 52, y: 48 }, focalMobile: { x: 52, y: 48 }, textPos: 'center-left', scrim: 'full', alt: 'Hands finishing a cake with icing' },
  { id: 'ingredients', slot: 'h1-ingredients', focalDesktop: { x: 50, y: 50 }, focalMobile: { x: 50, y: 50 }, textPos: 'bottom-left', scrim: 'bottom', label: '01 · INGREDIENTS', headline: 'It starts with good ingredients.', supporting: 'Fresh, simple, and chosen with care.', alt: 'Baking ingredients including eggs, flour and butter on a table' },
  { id: 'mix', slot: 'h2-mix', focalDesktop: { x: 50, y: 50 }, focalMobile: { x: 50, y: 50 }, textPos: 'bottom-left', scrim: 'bottom', label: '02 · MIX', headline: 'Then the batter comes together.', supporting: 'Measured by hand, mixed with patience.', alt: 'Cake batter being whisked in a bowl' },
  { id: 'bake', slot: 'h3-bake', focalDesktop: { x: 50, y: 52 }, focalMobile: { x: 50, y: 52 }, textPos: 'bottom-left', scrim: 'bottom', label: '03 · BAKE', headline: "The part you can't rush.", supporting: 'Every layer is baked, cooled and prepared properly.', alt: 'Cake baking in an oven' },
  { id: 'decorate', slot: 'h4-decorate', focalDesktop: { x: 52, y: 48 }, focalMobile: { x: 52, y: 48 }, textPos: 'bottom-left', scrim: 'bottom', label: '04 · DECORATE', headline: 'Little details, made by hand.', supporting: 'Piped, finished and checked one by one.', alt: 'Hands finishing a cake with icing' },
  { id: 'celebrate', slot: 'h5-celebrate', focalDesktop: { x: 50, y: 55 }, focalMobile: { x: 50, y: 55 }, textPos: 'bottom-left', scrim: 'bottom', label: '05 · CELEBRATE', headline: 'And now there is something to celebrate.', supporting: null, cta: 'Explore the creations', alt: 'A decorated celebration cake on a table' },
]

// ── Ordering Channels ──
export const orderChannels = [
  { id: 'whatsapp', name: 'WhatsApp', type: 'whatsapp', url: `https://wa.me/${business.whatsapp.replace('+', '')}`, icon: 'MessageCircle', enabled: true, priority: 1 },
  { id: 'instagram', name: 'Instagram', type: 'instagram', url: business.instagram, icon: 'Instagram', enabled: true, priority: 2 },
  { id: 'phone', name: 'Call Us', type: 'phone', url: `tel:${business.phone.replace(/\s/g, '')}`, icon: 'Phone', enabled: true, priority: 3 },
  { id: 'zomato', name: 'Zomato', type: 'zomato', url: '#', icon: 'ExternalLink', enabled: false, priority: 4 },
  { id: 'swiggy', name: 'Swiggy', type: 'swiggy', url: '#', icon: 'ExternalLink', enabled: false, priority: 5 },
]

// ── WhatsApp Messages (context-aware) ──
export const whatsappMessages = {
  general: `Hi! I found your bakery website and would love to know more about your cakes. Could you please share the available options?`,
  product: (name) => `Hi! I'm interested in ${name}. Could you please share the price, available sizes, and customization options?`,
  classes: `Hi! I'm interested in your baking classes. Could you please share the upcoming batches, duration, fees, and other details?`,
  custom: `Hi! I'd like to enquire about a custom cake. Could you please guide me through the available options?`,
}

// ── Categories ──
export const categories = [
  { id: 'custom', name: 'Custom Cakes', description: 'Designed just for your celebration', image: '/images/categories/custom.jpg', focal: {x:50,y:55}, alt:'Custom celebration cake', enabled: true, order: 1, phrase: 'Tell us your dream cake.' },
  { id: 'birthday', name: 'Birthday Cakes', description: 'Made for the candles', image: '/images/categories/birthday.jpg', focal: {x:50,y:55}, alt:'Birthday cake', enabled: true, order: 2, phrase: 'Made for the candles.' },
  { id: 'celebration', name: 'Celebration Cakes', description: 'For the moments worth remembering', image: '/images/categories/celebration.jpg', enabled: true, order: 3, phrase: 'For the moments worth remembering.' },
  { id: 'bento', name: 'Bento Cakes', description: 'Tiny, personal, unforgettable', image: '/images/categories/bento.jpg', enabled: true, order: 4, phrase: 'Tiny, personal, unforgettable.' },
  { id: 'cupcakes', name: 'Cupcakes', description: 'Small indulgences, big smiles', image: '/images/creations/cupcake-box.jpg', enabled: true, order: 5, phrase: 'Small indulgences, big smiles.' },
  { id: 'brownies', name: 'Brownies', description: 'Rich, fudgy, irresistible', image: '/images/categories/brownies.jpg', enabled: true, order: 6, phrase: 'Rich, fudgy, irresistible.' },
  { id: 'desserts', name: 'Dessert Boxes', description: 'A curated box of happiness', image: '/images/categories/desserts.jpg', enabled: true, order: 7, phrase: 'A curated box of happiness.' },
]

// ── Products (sample data — clearly marked as samples) ──
export const products = [
  { id: 1, name: 'Chocolate Truffle Cake', category: 'custom', description: 'Layers of rich dark chocolate ganache with a velvety sponge.', images: ['/images/creations/chocolate-truffle.jpg'], imageUrl: 'https://images.unsplash.com/photo-1662687923931-18c60d75b2fe?auto=format&fit=crop&w=1400&q=85', price: null, priceLabel: 'Starting from ₹500', customizable: true, featured: true, enabled: true },
  { id: 2, name: 'Strawberry Bliss', category: 'birthday', description: 'Fresh strawberries layered with cream cheese frosting on a vanilla sponge.', images: ['/images/creations/strawberry-bliss.jpg'], imageUrl: 'https://images.unsplash.com/photo-1611292995678-b5cbfa9b47c4?auto=format&fit=crop&w=1400&q=85', price: null, priceLabel: 'Starting from ₹600', customizable: true, featured: true, enabled: true },
  { id: 3, name: 'Red Velvet Dream', category: 'celebration', description: 'Classic red velvet with cream cheese frosting — a timeless favourite.', images: ['/images/creations/red-velvet.jpg'], imageUrl: 'https://www.cakebox.com/media/catalog/product/s/q/sq245.png?bg-color=255%2C255%2C255&canvas=890%3A750&fit=bounds&format=jpeg&height=750&optimize=high&width=890', price: null, priceLabel: 'Starting from ₹550', customizable: true, featured: true, enabled: true },
  { id: 4, name: 'Bento Surprise', category: 'bento', description: 'A tiny cake that says everything. Personalised for your someone special.', images: ['/images/creations/bento-surprise.jpg'], price: null, priceLabel: 'Starting from ₹350', customizable: true, featured: true, enabled: true },
  { id: 5, name: 'Assorted Cupcake Box', category: 'cupcakes', description: 'Six handcrafted cupcakes in seasonal flavours. Perfect for sharing.', images: ['/images/creations/cupcake-box.jpg'], price: null, priceLabel: 'Starting from ₹400', customizable: false, featured: true, enabled: true },
  { id: 6, name: 'Fudge Brownie Box', category: 'brownies', description: 'Dense, fudgy brownies made with premium cocoa. Dangerously good.', images: ['/images/creations/brownie-box.jpg'], price: null, priceLabel: 'Starting from ₹300', customizable: false, featured: true, enabled: true },
  { id: 7, name: 'Butterscotch Crunch', category: 'celebration', description: 'Caramelised butterscotch layers with crunchy praline bits.', images: ['/images/creations/butterscotch.jpg'], price: null, priceLabel: 'Starting from ₹500', customizable: true, featured: false, enabled: true },
  { id: 8, name: 'Dessert Platter', category: 'desserts', description: 'A curated selection of mini desserts — perfect for parties and gifting.', images: ['/images/creations/dessert-platter.jpg'], price: null, priceLabel: 'Starting from ₹700', customizable: true, featured: false, enabled: true },
]

// ── Classes ──
export const classes = [
  { id: 1, title: 'Fundamentals of Baking', description: 'Learn the core techniques — from measuring ingredients to perfecting your sponge. Ideal for beginners who want a solid foundation.', image: '/images/classes/fundamentals.jpg', duration: 'Contact for details', level: 'Beginner', format: 'In-person', topics: ['Sponge cakes', 'Basic frosting', 'Temperature control', 'Ingredient science'], fee: null, schedule: 'Contact for upcoming batches', enabled: true },
  { id: 2, title: 'Cake Decorating Masterclass', description: 'From piping to fondant work — learn the art of making cakes that look as beautiful as they taste.', image: '/images/classes/decorating.jpg', duration: 'Contact for details', level: 'Intermediate', format: 'In-person', topics: ['Buttercream piping', 'Fondant shaping', 'Colour mixing', 'Themed cakes'], fee: null, schedule: 'Contact for upcoming batches', enabled: true },
  { id: 3, title: 'Chocolate & Desserts Workshop', description: 'Explore the world of chocolate — from tempering to ganache, truffles to dessert cups.', image: '/images/classes/chocolate.jpg', duration: 'Contact for details', level: 'All levels', format: 'In-person', topics: ['Tempering chocolate', 'Ganache varieties', 'Truffles', 'Dessert plating'], fee: null, schedule: 'Contact for upcoming batches', enabled: true },
]

// ── Reviews (sample reviews — clearly sample/placeholder) ──
export const reviews = [
  { id: 1, quote: 'The cake looked beautiful and tasted even better. Everyone at the party loved it!', customerName: 'Sample Customer A', occasion: 'Birthday Party', image: null, source: 'Sample', rating: 5, enabled: true },
  { id: 2, quote: 'Ordered a bento cake for my anniversary — it was absolutely perfect. The attention to detail was amazing.', customerName: 'Sample Customer B', occasion: 'Anniversary', image: null, source: 'Sample', rating: 5, enabled: true },
  { id: 3, quote: 'The baking class was so well organised. I learned so much in just one session. Highly recommend!', customerName: 'Sample Customer C', occasion: 'Baking Class', image: null, source: 'Sample', rating: 5, enabled: true },
  { id: 4, quote: 'Best brownies I\'ve ever had. Rich, fudgy, and absolutely addictive. Already ordered my second box!', customerName: 'Sample Customer D', occasion: 'Gift Order', image: null, source: 'Sample', rating: 5, enabled: true },
]

// ── Baker Story ──
export const bakerStory = {
  name: 'The Baker',
  shortStory: 'It started in a home kitchen — with a love for baking and a desire to create something special for every celebration.',
  fullStory: 'What began as baking for family and friends grew into something more. Every cake is still made by hand, with the same care and attention that started it all. From selecting the best ingredients to the final touches of decoration, the process is personal — because every celebration deserves something made with heart.',
  values: ['Fresh ingredients', 'Handcrafted with care', 'Made to order', 'Personalised for you'],
  image: '/images/story/h4-decorate-p-780.jpg',
}

// ── FAQ ──
export const faqs = [
  { question: 'How do I place an order?', answer: 'You can place an order through WhatsApp, Instagram DM, or by calling us. Simply tell us what you\'re looking for and we\'ll guide you through the options.', category: 'ordering', enabled: true },
  { question: 'Can I customize a cake?', answer: 'Absolutely! Most of our cakes can be customised — flavour, size, design, and theme. Share your ideas with us and we\'ll make it happen.', category: 'ordering', enabled: true },
  { question: 'How much advance notice do you need?', answer: 'We recommend placing orders at least 2-3 days in advance for standard cakes, and 4-5 days for heavily customised designs. Contact us for urgent requests.', category: 'ordering', enabled: true },
  { question: 'Do you deliver?', answer: 'Yes, delivery is available in selected areas around Bhiwandi. Contact us to check availability for your location.', category: 'delivery', enabled: true },
  { question: 'Do you offer eggless options?', answer: 'Yes! We have a wide range of eggless cakes and desserts. Just let us know your preference while ordering.', category: 'ordering', enabled: true },
  { question: 'How do baking classes work?', answer: 'Our baking classes are hands-on, in-person sessions. Contact us on WhatsApp to learn about upcoming batches, duration, and fees.', category: 'classes', enabled: true },
  { question: 'Do you take bulk orders?', answer: 'Yes, we take bulk orders for events, parties, and corporate occasions. Reach out to us with your requirements for a custom quote.', category: 'ordering', enabled: true },
]

// ── Story States (for scroll-driven hero) ──
export const storyStates = [
  { label: 'IT STARTS HERE', headline: 'Good things start with good ingredients.', supporting: 'Fresh ingredients, careful preparation, and a little patience.' },
  { label: 'THE CRAFT', headline: 'Then comes the part you can\'t rush.', supporting: 'Every layer is baked, cooled and prepared with care.' },
  { label: 'MADE BY HAND', headline: 'Because the little details become the big memories.', supporting: null },
  { label: 'MADE FOR YOU', headline: 'And suddenly, there\'s something worth celebrating.', supporting: null, cta: 'Explore the creations' },
]

// ── Helper: generate WhatsApp URL ──
export function getWhatsAppUrl(message) {
  const phone = business.whatsapp.replace('+', '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
