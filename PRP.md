# PRP — Premium Home Bakery & Cake Classes Website

## 0. IMPORTANT INSTRUCTION TO THE BUILDING AGENT

You are not being asked to create a generic bakery website.

You are being asked to build a **premium, emotionally persuasive, mobile-first digital presence for a home bakery / cake artist**, designed as a reusable template that can later be adapted to different home bakers.

The website's primary psychological objective is:

> **Make the visitor want the cake before they think about ordering it.**

The secondary objective is:

> **Introduce and convert visitors interested in baking classes without allowing the classes to overpower the bakery's primary purpose.**

The final result should feel like a **real premium food brand**, not a template, SaaS dashboard, restaurant ordering system, or generic small-business website.

Do not blindly follow generic UI patterns.

Use strong visual hierarchy, food photography, typography, composition, motion, whitespace, storytelling, and conversion psychology deliberately.

If you have access to design/research skills such as UI/UX analysis, typography systems, visual hierarchy, design-system generation, image research, animation libraries, or similar skills, use them where appropriate.

Do not ask unnecessary clarification questions when a reasonable design decision can be made.

Make decisions like a senior product designer, art director, UX designer, conversion designer, and frontend engineer working together.

---

# 1. PRODUCT OVERVIEW

## Working title

**Home Bakery Showcase**

The actual bakery/business name must be configurable.

Example/sample business:

**S19 Cakes & Cake Classes**

Use S19 only as sample/reference content where useful. Do not hard-code the entire website around S19.

Public reference information indicates S19 Cakes & Cake Classes is associated with Temghar, Bhiwandi and cake/cookery classes. Treat third-party information as sample/reference material and do not invent business facts, ratings, reviews, prices, achievements, certifications, or product claims.

The website architecture must work for:

* home bakers
* cake artists
* dessert makers
* small pastry businesses
* home-based confectioners
* bakers who also teach classes

---

# 2. ONE-SENTENCE PRODUCT IDEA

A cinematic, premium, mobile-first website template for home bakers that turns beautiful cake craftsmanship into desire, trust, discovery, and ultimately an easy path to order or enquire.

---

# 3. PRIMARY BUSINESS OBJECTIVE

The website should accomplish the following in order:

1. Stop the visitor visually.
2. Make them hungry.
3. Make the product feel handcrafted and desirable.
4. Establish the baker as a real person and skilled creator.
5. Let the visitor discover the bakery's creations.
6. Build trust using genuine reviews and social proof.
7. Introduce baking classes as a secondary offering.
8. Give the visitor multiple ways to order/contact.
9. Make the journey extremely easy on mobile.

The site should never feel like:

> "Here is our business information."

It should feel like:

> "You just discovered someone who makes something you genuinely want."

---

# 4. TARGET AUDIENCE

## Primary audience

People looking for:

* birthday cakes
* celebration cakes
* custom cakes
* bento cakes
* cupcakes
* brownies
* dessert boxes
* pastries
* special occasion desserts
* customized bakery products
* home-baked products

## Secondary audience

People interested in:

* learning baking
* cake decorating
* hobby baking
* professional/skill development
* workshops
* cake-making classes

## Visitor characteristics

Many visitors will arrive from:

* Instagram
* WhatsApp
* social media posts
* Google
* friends/family recommendations
* QR codes
* delivery-platform profiles

Assume a large percentage of traffic is mobile.

The mobile experience is therefore the primary experience, not a secondary responsive adaptation.

---

# 5. CORE USER JOURNEY

The intended emotional journey is:

**Craving → Curiosity → Craft → Discovery → Trust → Desire → Action**

More concretely:

```text
Landing
↓
Immediate visual appetite trigger
↓
Cinematic bakery story
↓
Discover featured creations
↓
Explore categories
↓
See the human behind the cakes
↓
See genuine customer proof
↓
Optional discovery of classes
↓
Choose ordering/contact method
↓
WhatsApp / Zomato / Swiggy / other configured channel
```

Do not force users through every step.

Navigation and CTAs must allow users to jump directly to what they want.

---

# 6. PAGE ARCHITECTURE

Keep the website compact.

## Main pages

### 1. Home

Primary storytelling and conversion page.

### 2. Creations

Full visual catalogue of cakes and bakery products.

### 3. Classes

Dedicated page for baking classes/workshops.

### 4. About

Deeper baker story and credibility.

### 5. Contact / Order

Centralized ordering/contact options.

FAQ can remain primarily on Home and optionally be reused on Classes.

Do not create unnecessary pages for individual products unless the implementation later demonstrates that SEO or product detail requirements justify them.

---

# 7. HOMEPAGE STRUCTURE

The homepage should follow this sequence:

```text
1. Hero / Appetite Trigger
2. Cinematic Making Story
3. Featured Creations
4. Explore Categories
5. Baker Story / About
6. Social Proof / Reviews
7. Classes Introduction
8. Ordering / Conversion CTA
9. FAQ
10. Footer
```

The homepage must feel like a continuous visual story rather than a collection of unrelated blocks.

---

# 8. HERO SECTION

## Objective

The first screen should trigger:

> "I want that."

Do not begin with a large paragraph explaining the bakery.

Do not begin with:

> Welcome to S19 Cakes.

Do not make the hero informational.

The hero is primarily visual and emotional.

## Hero composition

Use the provided bakery video asset:

```text
/public/video/video.*
```

Do not assume a fixed extension. Detect the actual available file and reference the correct asset.

If only one video exists, use it as the hero/story video.

## Video behavior

The video should:

* autoplay where browser policies permit
* be muted
* use inline playback
* loop gracefully
* cover the visual area
* maintain high-quality food framing
* never block interaction
* never become the only way to understand the content
* have a poster/fallback image
* gracefully degrade to the poster image if video cannot load
* support mobile
* avoid causing layout shifts

Use a video implementation equivalent to:

* muted
* autoplay
* playsinline
* loop

Do not include audible autoplay.

---

# 9. HERO STORY INTERACTION

## FINAL DECISION

Use **scroll-driven storytelling states**, while the video itself continues independently in time.

Do NOT map video frames directly to scroll position.

Do NOT require scroll position to control video playback.

The video is an independent cinematic layer.

The user's scroll controls the **storytelling content layer**.

## Concept

The video remains visually present while the copy transitions through several narrative states.

Example:

### State 1

Small label:

`IT STARTS HERE`

Headline:

**Good things start with good ingredients.**

Supporting text:

Fresh ingredients, careful preparation, and a little patience.

---

### State 2

Small label:

`THE CRAFT`

Headline:

**Then comes the part you can't rush.**

Supporting text:

Every layer is baked, cooled and prepared with care.

---

### State 3

Small label:

`MADE BY HAND`

Headline:

**Because the little details become the big memories.**

---

### State 4

Small label:

`MADE FOR YOU`

Headline:

**And suddenly, there's something worth celebrating.**

CTA:

**Explore the creations**

These are directional examples. Refine the final copy for the selected sample bakery.

## Important

Do not generate text inside the video.

All typography must be HTML/CSS content layered over the video.

This allows the template to be reused and copy to be changed without regenerating the video.

---

# 10. HERO RESPONSIVE BEHAVIOR

## Desktop

Use a cinematic composition.

Possible structure:

* full viewport or near-full viewport visual
* video as dominant visual field
* subtle gradient/overlay only where necessary
* text positioned with intentional negative space
* large expressive headline
* small metadata/label
* understated CTA
* scroll indicator

Do not cover the entire cake with text.

The food remains the hero.

## Mobile

Do not simply shrink the desktop hero.

Recompose it.

Use:

* portrait-friendly crop
* strong focal point
* shorter text blocks
* readable overlay
* larger touch targets
* reduced decorative complexity
* enough contrast
* no text collision with important food details

If the video framing is unsuitable for mobile, use a dedicated mobile poster/crop or CSS object-position strategy.

If necessary, use a mobile-specific asset later.

---

# 11. REDUCED MOTION

Respect the user's system-level reduced-motion preference.

When `prefers-reduced-motion: reduce` is active:

* remove unnecessary transitions
* avoid large movement effects
* avoid aggressive parallax
* avoid continuous decorative motion
* simplify text transitions
* ensure all content remains accessible
* use a static poster or minimally animated visual where appropriate

The website must remain beautiful without motion.

Motion should enhance the story, not be required to understand it.

---

# 12. DESIGN DIRECTION

## DESIGN CONCEPT

### "Warm Premium Patisserie"

The visual language should combine:

* premium patisserie
* artisan craftsmanship
* intimate home kitchen
* modern Indian small-business warmth
* editorial typography
* cinematic food photography
* restrained luxury

Do not make it:

* childish
* overly pink
* overly feminine
* cartoonish
* rustic farmhouse
* generic beige Canva template
* luxury hotel website
* black-and-gold restaurant website
* excessive glassmorphism
* excessive gradients
* dashboard-like
* overly minimalist to the point of feeling cold

The website must feel **warm enough to eat from and premium enough to remember**.

---

# 13. COLOR SYSTEM

Use a warm neutral foundation.

Suggested base palette:

```text
Warm Ivory
#F7F2EA

Soft Cream
#EFE5D6

Deep Cocoa
#2A211C

Warm Brown
#5A4032

Caramel
#B98255

Soft Butter
#E7C98C

Muted Berry
#8B4D58

Pure White
#FFFFFF
```

Do not use all colors everywhere.

The dominant visual colors should come from the food photography.

UI colors should frame the food.

The actual bakery brand can override the accent colors through configuration.

Create CSS variables/design tokens so the template can be rebranded easily.

---

# 14. TYPOGRAPHY

Use exactly two primary font families.

## Display

**Fraunces**

Use for:

* hero headlines
* major section headlines
* emotional statements
* selected product/category titles
* large editorial moments

Use restrained weights.

Do not turn every heading into an oversized decorative serif.

## Functional

**DM Sans**

Use for:

* navigation
* body text
* product descriptions
* prices
* metadata
* buttons
* forms
* FAQ
* class information
* ordering details

Typography should create contrast:

```text
Fraunces = emotion / appetite / craft
DM Sans = clarity / action / information
```

Avoid adding a third decorative/script font unless the actual bakery brand requires it.

Do not use script typography for body content.

---

# 15. TYPOGRAPHIC HIERARCHY

Create a deliberate type scale.

Hero:

* very large
* short
* high contrast
* expressive

Section headings:

* large but controlled

Supporting text:

* comfortable reading width
* generous line height

Labels:

* small
* uppercase where appropriate
* letter-spaced
* used sparingly

Buttons:

* highly readable
* medium weight
* generous touch area

Prices:

* clear
* visually subordinate to product photography but easy to locate

---

# 16. SPACING AND LAYOUT

Use generous whitespace.

The website should breathe.

Do not create:

* dense grids
* tiny cards
* crowded menus
* excessive borders
* excessive shadows

Prefer:

* large image compositions
* asymmetric layouts
* strong vertical rhythm
* editorial negative space
* large section transitions
* full-width visual moments

Use a consistent spacing scale.

---

# 17. NAVIGATION

Desktop:

* logo/business name
* Home
* Creations
* Classes
* About
* Order/Contact

Keep navigation visually restrained.

The primary CTA should be something like:

**Order / Enquire**

Do not create a huge aggressive CTA.

## Mobile

Use a clean hamburger navigation.

Additionally, include a persistent mobile action area where appropriate:

* WhatsApp
* Order

Do not allow the sticky action bar to cover important content.

Ensure safe-area spacing on modern mobile devices.

---

# 18. CINEMATIC MAKING STORY SECTION

After the hero, continue the emotional narrative.

Use the same video as the primary visual storytelling asset.

Do not immediately jump into a catalogue.

The user should first understand:

> Someone actually makes these.

Use the pinned video composition with scroll-driven text states.

The section should feel like a miniature food advertisement.

Potential structure:

```text
Visual
+
Narrative
+
Micro-detail
+
CTA
```

The transitions should be smooth but restrained.

---

# 19. FEATURED CREATIONS

Introduce the products after the story.

Headline direction:

> **The ones people come back for.**

or:

> **A little difficult to resist.**

Show 4–6 strongest examples.

Each item can include:

* image
* name
* short description
* category
* optional price/from-price
* order/enquire action

Do not display 20 products on Home.

The purpose of this section is desire and discovery.

CTA:

**See all creations →**

---

# 20. CATEGORY SHOWCASE

Create a visually rich category section.

Potential categories:

* Custom Cakes
* Birthday Cakes
* Celebration Cakes
* Bento Cakes
* Cupcakes
* Brownies
* Dessert Boxes
* Pastries
* Wedding / Event Cakes
* Seasonal Specials
* Other bakery products

Do not assume every bakery offers every category.

Categories must be data-driven.

Only display categories configured for that business.

## Category presentation

Do not use a boring dropdown.

Use large visual tiles/cards.

Each category should have:

* category name
* representative image
* optional short phrase
* subtle hover/tap interaction

Example:

```text
BIRTHDAY CAKES
Made for the candles.

[IMAGE]
```

---

# 21. CREATIONS PAGE

The Creations page is the complete visual catalogue.

Structure:

```text
Page introduction
↓
Category navigation/filter
↓
Product grid
↓
Product details
↓
Order/enquire actions
```

## Filtering

Allow:

* All
* Cakes
* Bento
* Cupcakes
* Brownies
* Desserts
* Celebration
* Custom
* Seasonal
* Other configured categories

On mobile, use a horizontal scroll filter or compact filter control.

Avoid desktop-only filter sidebars on mobile.

---

# 22. PRODUCT CARD

Product cards should prioritize photography.

Suggested information:

* product image
* product name
* category
* short descriptor
* optional price
* optional "Customizable"
* order/enquire CTA

Do not create fake e-commerce behavior.

This is primarily a showcase and conversion system.

---

# 23. PRODUCT DETAIL

A product detail experience may be a modal/drawer or dedicated route depending on implementation.

Show:

* large image
* additional images if available
* product name
* category
* description
* flavor information
* size/serving information if configured
* starting price if configured
* customization availability
* ordering options

CTA options:

```text
WhatsApp
Zomato
Swiggy
Other platform
Call
```

Only show channels that are configured.

---

# 24. ORDERING SYSTEM

The website is not the payment/order-processing platform.

Its job is to send the customer to the correct ordering channel.

Each business should have configurable ordering channels.

Example data:

```text
WhatsApp
Zomato
Swiggy
Instagram
Phone
Other
```

Each channel should have:

* label
* icon
* URL/number
* enabled/disabled state
* optional priority

---

# 25. CONTEXT-AWARE WHATSAPP MESSAGES

Do not simply link to the same WhatsApp chat everywhere.

Generate contextual pre-filled messages.

## General

Example:

> Hi! I found your bakery website and would love to know more about your cakes. Could you please share the available options?

## Product

> Hi! I'm interested in [PRODUCT NAME]. Could you please share the price, available sizes, and customization options?

## Classes

> Hi! I'm interested in your baking classes. Could you please share the upcoming batches, duration, fees, and other details?

## Custom cake

> Hi! I'd like to enquire about a custom cake for [OCCASION]. Could you please guide me through the available options?

Messages should be configurable.

Never expose sensitive information unnecessarily.

---

# 26. ABOUT THE BAKER

Use a two-stage narrative.

## Stage 1 — Human story

Example direction:

> It started in a home kitchen.

Tell the story of:

* why they started
* love for baking
* personal journey
* relationship with customers

## Stage 2 — Credibility

Then establish:

* experience
* specialties
* teaching
* achievements
* certifications if genuinely provided
* approach to ingredients
* customization expertise

Do not fabricate credentials.

Use real content supplied by the business.

---

# 27. SOCIAL PROOF

Use genuine social proof.

Possible sources:

* customer reviews
* customer photos
* Instagram posts
* tagged customer content
* delivery-platform ratings
* testimonials
* celebration photographs

Do not fabricate:

* reviews
* names
* ratings
* follower counts
* awards
* customer photographs

For sample/demo data, clearly treat it as sample content internally.

---

# 28. REVIEW DESIGN

Do not create a generic three-card testimonial block.

Create an editorial social-proof experience.

Possible composition:

Large quote:

> “The cake looked beautiful and tasted even better.”

Then:

* customer name
* occasion
* optional photo
* source badge if genuinely available

Use a mixture of:

* quote
* photo
* cake
* customer context

The food should remain the visual focus.

---

# 29. CLASSES — SECONDARY FOCUS

Classes should never dominate the homepage.

Introduce them after trust has been established.

Possible homepage section:

> **Want to make it yourself?**

Supporting copy:

> Learn the techniques behind the cakes, from baking the layers to finishing the details.

CTA:

**Explore classes →**

Secondary CTA:

**Ask on WhatsApp**

---

# 30. CLASSES PAGE

Structure:

```text
Hero
↓
Why learn here
↓
Available classes
↓
What you'll learn
↓
Class format
↓
Student/cake gallery
↓
Testimonials
↓
Upcoming batches
↓
FAQ
↓
WhatsApp enquiry
```

Each class can include:

* title
* image
* description
* duration
* level
* format
* topics
* fee if available
* batch information
* enquiry CTA

Do not invent pricing or schedules.

---

# 31. ABOUT PAGE

The About page expands on the homepage story.

Include:

* baker portrait
* story
* journey
* philosophy
* specialties
* teaching
* values
* gallery
* CTA

The page should feel personal, not corporate.

---

# 32. CONTACT / ORDER PAGE

Create a simple conversion hub.

Headline:

> **Ready to order something delicious?**

Show:

* WhatsApp
* Zomato
* Swiggy
* other delivery platform links
* phone
* Instagram
* location if publicly appropriate
* classes enquiry

Do not overload the page.

The primary CTA should be obvious.

---

# 33. FAQ

Include only useful questions.

Potential questions:

### How do I place an order?

Explain available ordering channels.

### Can I customize a cake?

Explain customization.

### How much advance notice is required?

Business-specific.

### Do you deliver?

Business-specific.

### Which areas do you deliver to?

Business-specific.

### Do you offer eggless options?

Business-specific.

### Do you take bulk orders?

Business-specific.

### How do baking classes work?

Link to Classes.

### How do I enquire about a custom cake?

WhatsApp/contact CTA.

Do not invent answers.

---

# 34. FOOTER

Footer should contain:

* logo/business name
* short positioning statement
* navigation
* creations
* classes
* about
* contact
* WhatsApp
* social links
* ordering platforms
* copyright

Keep it elegant.

---

# 35. IMAGERY SYSTEM

Images are extremely important.

If real business images exist, prioritize them.

Do not replace real cake photography with generic stock photography.

If images are missing in a prototype:

1. Search for appropriate royalty/licensed imagery if the environment permits.
2. Prefer visually consistent food photography.
3. If image-generation capability is available, generate custom placeholder imagery.
4. Keep generated/sample assets clearly replaceable.
5. Never imply generated imagery is a real customer/product photograph.

Every image must serve a purpose.

---

# 36. IMAGE ART DIRECTION

Images should generally have:

* natural food textures
* appetizing close-ups
* realistic frosting
* visible crumb/texture where appropriate
* warm natural light
* controlled depth of field
* premium food-advertising composition
* real-looking ingredients
* human hands where appropriate
* subtle kitchen context

Avoid:

* sterile CGI-looking cakes
* excessive props
* unrealistic frosting
* plastic-looking food
* over-saturated colors
* stock-photo clichés
* excessive flowers/plates/decorations
* visual clutter

---

# 37. IMAGE SEARCH / GENERATION INSTRUCTION

If images need to be sourced or generated, do not randomly pick attractive bakery images.

They must fit the established art direction:

```text
warm premium patisserie
artisan home bakery
cinematic natural light
Indian home-baker context where appropriate
realistic cake textures
cream / ivory / cocoa palette
editorial food photography
human craftsmanship
premium but approachable
```

Maintain visual consistency across the entire site.

---

# 38. MOTION SYSTEM

Motion should feel like food advertising, not a gaming website.

Use:

* soft fade
* subtle translate
* gentle scale
* masked image reveals
* slow image movement
* restrained text transitions
* section reveal
* subtle hover effects

Avoid:

* bouncing cards
* excessive parallax
* cursor gimmicks
* spinning objects
* aggressive 3D
* constant floating elements
* excessive blur
* distracting transitions

Animation duration should generally feel calm.

---

# 39. SCROLL STORY IMPLEMENTATION

The story section should use a sticky visual container and changing content.

Concept:

```text
Story Section
┌─────────────────────────────┐
│                             │
│      STICKY VIDEO           │
│                             │
│   ┌─────────────────────┐   │
│   │                     │   │
│   │       VIDEO         │   │
│   │                     │   │
│   └─────────────────────┘   │
│                             │
└─────────────────────────────┘

As user scrolls:

Story State 1
↓
Story State 2
↓
Story State 3
↓
Story State 4
↓
Normal document flow resumes
```

The video itself continues independently.

The copy transitions based on scroll position.

Do not freeze video playback according to scroll.

---

# 40. MOBILE STORY IMPLEMENTATION

On small screens, do not force a complicated desktop sticky layout.

Possible mobile behavior:

* video remains visible in a stable container
* narrative cards/blocks transition below/over the video
* sticky behavior can be simplified
* text remains readable
* CTA remains reachable
* no horizontal overflow
* no tiny controls

The experience should feel intentional rather than like a broken desktop animation.

---

# 41. PERFORMANCE REQUIREMENTS

This is a food website, but it must still load quickly.

The hero video must not destroy performance.

Use:

* compressed video
* appropriate resolution
* modern video format when supported
* MP4 fallback
* poster image
* lazy loading for non-critical media
* responsive image sizing
* modern image formats where appropriate
* `srcset`/responsive images
* dimensions/aspect ratios to prevent layout shifts
* lazy loading for below-fold images
* avoid loading every gallery image immediately

Do not convert the hero video into an animated GIF.

Use actual video.

The current asset is located at:

```text
/public/video/video.*
```

Preserve the original asset.

Create optimized derivatives only if needed.

---

# 42. VIDEO FALLBACK

If video:

* fails to load
* is unsupported
* is blocked
* is unavailable
* is too expensive to load under an appropriate performance strategy

show a strong poster image.

The story must still make sense.

Never leave a black empty hero.

---

# 43. ACCESSIBILITY

Implement accessible:

* semantic HTML
* headings in correct hierarchy
* keyboard navigation
* visible focus states
* accessible buttons
* accessible links
* meaningful image alt text
* sufficient contrast
* reduced-motion support
* accessible navigation
* accessible dialogs/drawers
* screen-reader-friendly product information

Never encode important information only through animation.

---

# 44. DATA / CONTENT MODEL

The template must separate content from presentation.

Create a centralized configuration/data structure containing:

## Business

```text
name
tagline
description
logo
heroVideo
heroPoster
phone
whatsapp
instagram
location
deliveryInformation
```

## Ordering channels

```text
name
type
url
icon
enabled
priority
```

## Categories

```text
id
name
description
image
enabled
order
```

## Products

```text
id
name
category
description
images
price
priceLabel
customizable
featured
enabled
orderLinks
```

## Classes

```text
id
title
description
image
duration
level
price
topics
schedule
enabled
```

## Reviews

```text
id
quote
customerName
occasion
image
source
rating
enabled
```

## FAQ

```text
question
answer
category
enabled
```

Do not hard-code these values throughout components.

---

# 45. REUSABILITY

The website must be built so a new bakery can be created by changing:

* business name
* logo
* colors
* typography configuration if desired
* hero video
* poster
* images
* products
* categories
* classes
* reviews
* WhatsApp number
* ordering links
* social links
* contact information
* FAQ

without rebuilding the entire frontend.

---

# 46. SAMPLE CONTENT STRATEGY

Use S19 Cakes as the reference business only for realistic sample structure.

Do not fabricate missing information.

If a field is unavailable:

* use clearly marked sample/placeholder content
* or leave it configurable

Do not create fake reviews and present them as real.

Do not create fake Zomato/Swiggy links and imply they belong to S19.

For demonstration purposes, external ordering links can be placeholder/configurable values.

---

# 47. DESIGN DETAILS

## Buttons

Primary:

* dark cocoa/near-black background
* warm white text
* subtle rounded corners
* not pill-shaped everywhere

Secondary:

* outlined
* understated

WhatsApp:

Use recognizable WhatsApp treatment only where appropriate.

Do not turn the entire site green because WhatsApp is an ordering option.

---

# 48. CARDS

Cards should be image-led.

Avoid generic:

```text
[icon]
Title
Description
Button
```

for everything.

Food should be represented visually.

Prefer:

```text
[Large food image]

CATEGORY

Product Name

Short emotional descriptor

Order →
```

---

# 49. ICONOGRAPHY

Use one coherent icon family.

Prefer clean, lightweight icons.

Potential icon system:

* Lucide or equivalent consistent icon library

Do not mix:

* emojis
* random SVG styles
* thick icons
* thin icons
* colorful icon packs

Icons should support the UI, not become decoration.

---

# 50. MICROCOPY / PSYCHOLOGICAL COPY

Copy should be:

* sensory
* emotionally intelligent
* concise
* memorable
* appetite-oriented
* human
* specific
* confident

Avoid generic phrases such as:

* "Welcome to our bakery"
* "We provide quality cakes"
* "Best cakes in town"
* "We are passionate about baking"

unless strategically rewritten.

Use sensory language where truthful:

* soft
* rich
* creamy
* freshly baked
* delicate
* indulgent
* handcrafted
* layered
* buttery
* celebratory

Do not make false claims.

The copy should create desire without becoming manipulative or exaggerated.

---

# 51. SEO

Implement foundational SEO:

* meaningful page titles
* meta descriptions
* semantic headings
* descriptive URLs
* Open Graph metadata
* structured data where appropriate
* LocalBusiness/Bakery structured data when the business information is genuine and available
* image alt text
* sitemap
* robots configuration

Do not add fake structured-data ratings or reviews.

---

# 52. LOCAL BUSINESS SUPPORT

Because these are often local home businesses, support:

* city
* neighborhood
* delivery areas
* phone
* WhatsApp
* business hours if provided
* map link if appropriate
* ordering platform links

Only show publicly appropriate information.

---

# 53. CONVERSION STRATEGY

Every major section should have a purpose.

Hero:

**Explore creations**

Creations:

**Order / enquire**

Categories:

**Explore category**

About:

**Meet the baker**

Reviews:

**See creations**

Classes:

**Explore classes**

Final CTA:

**Order something special**

Avoid putting a CTA on every line.

---

# 54. FINAL CONVERSION SECTION

Create a visually strong final section before the FAQ/footer.

Concept:

Large image or full-width cake composition.

Headline:

> **So... what are we celebrating?**

Supporting text:

> Tell us what you're imagining, and let's make it something worth remembering.

Buttons:

**Order on WhatsApp**

**Explore creations**

Optional:

**Order online**

This should be one of the strongest conversion moments on the page.

---

# 55. MOBILE-FIRST REQUIREMENTS

Test specifically at:

* 320px
* 360px
* 375px
* 390px
* 412px
* 430px
* tablet
* desktop

Check:

* hero crop
* video loading
* text readability
* sticky sections
* navigation
* horizontal overflow
* product grids
* filter controls
* WhatsApp CTA
* buttons
* footer
* FAQ
* image cropping

No horizontal scrolling should occur.

---

# 56. MOBILE ORDERING EXPERIENCE

On mobile, ordering must be extremely easy.

A persistent or strategically placed CTA can provide:

**WhatsApp**

and/or

**Order**

depending on context.

When user is viewing a product:

> Order this cake

should be much easier than navigating back to the homepage.

---

# 57. CONTENT PRIORITY

The hierarchy must remain:

```text
FOOD
↓
DESIRE
↓
CRAFT
↓
TRUST
↓
CHOICE
↓
ORDER
```

Classes should remain below the primary bakery story.

Do not let class content take over the hero.

---

# 58. WHAT NOT TO BUILD

Do not build:

* complex e-commerce checkout
* shopping cart
* payment gateway
* user accounts
* customer dashboards
* unnecessary authentication
* fake admin dashboard
* complicated CMS
* marketplace functionality
* food delivery tracking
* unnecessary animations
* excessive 3D
* scroll-controlled video playback
* audio autoplay
* giant mega-menu
* dozens of product pages

This is a **brand + discovery + conversion website**, not a delivery platform.

---

# 59. OPTIONAL FUTURE ADMIN SYSTEM

The initial version can use structured local/config data.

Future versions may add:

* admin dashboard
* product management
* category management
* review management
* class management
* ordering-link management
* image uploads
* analytics
* enquiry tracking
* availability management
* seasonal products

Do not overbuild this into V1 unless required.

---

# 60. FUTURE FEATURES

Potential future additions:

* online custom cake configurator
* occasion-based cake finder
* flavor selector
* size/serving calculator
* personalized cake enquiry form
* delivery-area checker
* availability calendar
* class booking
* payment integration
* Instagram feed
* customer gallery
* loyalty system
* recipe/content blog
* seasonal landing pages
* SEO location pages
* analytics dashboard
* lead management

These are future scope, not required for the first implementation.

---

# 61. TECHNICAL DIRECTION

Recommended frontend:

* React / Next.js
* Tailwind CSS
* Framer Motion or an equivalent lightweight motion system
* Lucide icons or equivalent
* structured local JSON/TS data initially

If the existing project already has an established stack, preserve it where practical instead of unnecessarily replacing it.

Do not introduce a backend unless there is an actual requirement.

---

# 62. COMPONENT ARCHITECTURE

Build reusable components such as:

```text
Navbar
MobileMenu
HeroVideo
StorySection
StoryState
FeaturedCreations
CategoryShowcase
ProductCard
ProductGrid
ProductDetail
CategoryFilter
BakerStory
ReviewSection
ReviewCard
ClassPreview
ClassCard
FAQ
OrderChannels
WhatsAppCTA
FinalCTA
Footer
```

Components should be data-driven.

---

# 63. ASSET ARCHITECTURE

Current root structure:

```text
/
├── public/
│   └── video/
│       └── video.*
└── ...
```

The existing video must be used.

Recommended future structure:

```text
public/
├── video/
│   └── video.*
│
├── images/
│   ├── hero/
│   ├── creations/
│   ├── categories/
│   ├── baker/
│   ├── classes/
│   ├── reviews/
│   └── social/
│
└── icons/
```

Do not duplicate the existing video unnecessarily.

---

# 64. VIDEO ASSET USAGE

The provided video should be treated as:

**Hero cinematic asset + bakery craftsmanship storytelling asset.**

Do not use it as:

* a random background on every page
* a decorative video unrelated to content
* a product gallery replacement
* a scroll-controlled video timeline

Use it primarily to establish the emotional identity of the homepage.

---

# 65. POSTER IMAGE

Create or derive a high-quality poster frame from the provided video.

The poster should:

* show the most appetizing frame
* preserve composition
* load quickly
* work on mobile
* remain attractive before playback

If an image-generation capability is available, do not generate a completely unrelated poster. Use the actual video's visual language or extract an appropriate frame.

---

# 66. ERROR / EMPTY STATES

The website must remain elegant when content is missing.

Examples:

If there are no classes:

Do not show an empty class grid.

If there are no reviews:

Hide the review section or show a configurable alternative.

If there is no Zomato link:

Do not show Zomato.

If there is no Swiggy link:

Do not show Swiggy.

If there are only five products:

Do not fabricate additional products.

If the video fails:

Use the poster.

---

# 67. DESIGN QUALITY BAR

Before considering the implementation complete, evaluate:

### Does it look like a premium food brand?

### Does the first screen create appetite?

### Does the food remain visually dominant?

### Does the typography feel intentional?

### Does the page feel warm rather than sterile?

### Does it feel handmade without looking amateur?

### Is the ordering path obvious?

### Does the mobile version feel designed rather than compressed?

### Does the animation feel cinematic rather than gimmicky?

### Does every section have a purpose?

### Could this be shown to a real bakery owner and immediately communicate the value of having a website?

If any answer is no, refine the design.

---

# 68. IMPORTANT IMPLEMENTATION PHILOSOPHY

Do not simply satisfy the component checklist.

The final website should feel art-directed.

The difference between:

> "A website containing bakery sections"

and

> "A premium bakery experience"

must be visible immediately.

Use composition, photography, typography, whitespace, pacing, motion, and copy to create the latter.

---

# 69. FINAL HOMEPAGE EXPERIENCE

The finished Home experience should roughly feel like:

```text
LAND

↓
Beautiful cake / cinematic video

"I want that."

↓

Story of how it is made

"Someone actually crafted this."

↓

Featured creations

"Show me more."

↓

Categories

"What kind do they make?"

↓

Baker story

"Who makes this?"

↓

Reviews / real customers

"Other people loved it."

↓

Classes

"Oh — I can learn this too."

↓

Final conversion

"Okay. I want one."

↓

WhatsApp / Zomato / Swiggy / other ordering channel
```

That emotional progression is more important than simply completing individual sections.

---

# 70. FINAL ACCEPTANCE CRITERIA

The PRP is complete only when the implementation satisfies all of the following:

* Premium bakery visual identity
* Mobile-first experience
* Existing hero video integrated
* Video does not depend on scroll position
* Scroll changes storytelling content
* Reduced-motion support
* Strong poster fallback
* Fast media loading strategy
* Home storytelling sequence implemented
* Featured creations implemented
* Category system implemented
* Dedicated Creations page
* Product showcase system
* Configurable external ordering links
* Context-aware WhatsApp messages
* Baker story
* Genuine social proof system
* Classes teaser
* Dedicated Classes page
* About page
* Contact/Order page
* FAQ
* Responsive navigation
* Mobile ordering experience
* Data-driven content architecture
* Reusable template architecture
* No fabricated business claims
* No fake reviews
* No unnecessary backend
* No unnecessary authentication
* No unnecessary e-commerce system
* Accessible semantic structure
* SEO foundations
* Performance-conscious video/image implementation
* Consistent typography
* Consistent iconography
* Consistent motion system
* Strong visual hierarchy
* Strong appetite/desire trigger
* Clear conversion paths

---

# 71. MOST IMPORTANT FINAL INSTRUCTION

Do not make the site look like a template even though it is technically a reusable template.

The **architecture should be reusable**.

The **experience should feel bespoke**.

Every bakery that uses this system should be able to replace its:

* name
* logo
* colors
* products
* photography
* story
* reviews
* classes
* ordering links

and still receive a coherent, premium experience.

The design system should adapt.

The emotional principle should remain:

> **Make them crave it.
> Make them trust the person who made it.
> Make ordering effortless.**

Build the experience around that principle.
