/**
 * ACE BY CEASAR ENYAKOIT — SITE CONFIGURATION
 * ---------------------------------------------------------
 * Edit ONLY this file to update your contact details,
 * swap sample photos for Ceasar's real work, add film links,
 * or update packages, FAQs, and timeline milestones.
 */

window.ACE_CONFIG = {
  brand: {
    wordmark: 'ace',
    fullName: 'Ace by Ceasar Enyakoit',
    owner: 'Ceasar Enyakoit',
    location: 'Jinja, Uganda',
    tagline: 'Raw moments, the beauty of nature, and details people overlook.'
  },

  /**
   * Leave empty strings ('') until you have the real details.
   * Empty values display clearly as "To be added" placeholders —
   * nothing fake is shown.
   */
  contacts: {
    whatsapp: '',        // e.g. '2567XXXXXXXX' (digits only, no + or spaces)
    phone: '',           // e.g. '+256 7XX XXX XXX'
    email: '',           // e.g. 'hello@yourdomain.com'
    instagram: '',       // e.g. 'https://instagram.com/yourhandle'
    instagramHandle: '', // e.g. '@yourhandle'
    youtube: ''          // optional: full channel URL
  },

  /**
   * Service areas shown on the Book page.
   * Adjust freely once confirmed.
   */
  serviceAreas: [
    { name: 'Jinja', note: 'Home base — no travel note needed', primary: true },
    { name: 'Eastern Uganda', note: 'Available by arrangement (sample placeholder)', sample: true },
    { name: 'Kampala & Central', note: 'Available by arrangement (sample placeholder)', sample: true },
    { name: 'Destination / elsewhere', note: 'Tell me where your day takes place', sample: true }
  ],

  /**
   * Helper builds an Unsplash URL from a photo ID, or returns
   * a local/custom URL (e.g. 'images/wedding-01.jpg') untouched.
   */
  mediaUrl(src, width = 1200) {
    if (!src) return '';
    if (src.startsWith('http') || src.startsWith('data:') || src.startsWith('images/') || src.startsWith('./') || src.startsWith('../')) {
      return src;
    }
    return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&q=80&w=${width}`;
  },

  /**
   * Hero image for the Home page + Portrait slot on About page.
   * Replace IDs with local paths like 'images/hero.jpg' or 'images/ceasar-portrait.jpg'.
   */
  hero: {
    home: '1583140311890-080463e25966',
    homeAlt: 'Lone tree across an open green field',
    aboutPortrait: '1551357176-7d517a48c209',
    aboutPortraitAlt: 'Sample portrait standing outdoors — to be replaced with a photo of Ceasar Enyakoit',
    photosHero: '1551357176-cef3fa140606',
    photosHeroAlt: 'Still water reflecting quiet sky — sample photo',
    filmsHero: '1606111267467-0f91f27e979d',
    filmsHeroAlt: 'Warm sunset silhouettes — sample film frame',
    servicesHero: '1578843367337-5fa6589690e3',
    servicesHeroAlt: 'Crowned bird in natural light — sample photo'
  },

  /**
   * Photo Gallery items for photos.html and Home reel.
   * Categories: 'ministry' | 'weddings' | 'portraits' | 'events' | 'nature'
   * NOTE: Currently uses Unsplash sample images from the original draft.
   * Replace each `src` with Ceasar's real photo path and set `sample: false`.
   */
  photos: [
    {
      id: 'p1',
      src: '1606111267467-0f91f27e979d',
      title: 'Sunset silhouettes',
      category: 'events',
      caption: 'The quiet breath right after the loud part of the day.',
      sample: true
    },
    {
      id: 'p2',
      src: '1592214644864-6afae1dceef0',
      title: 'Tall and curious',
      category: 'nature',
      caption: 'Patience pays off when you stop rushing past the field.',
      sample: true
    },
    {
      id: 'p3',
      src: '1557447636-028d8c59b13c',
      title: 'The quiet stare',
      category: 'nature',
      caption: 'A frame caught in stillness before anything moved.',
      sample: true
    },
    {
      id: 'p4',
      src: '1543336306-16c01a1cbaaa',
      title: 'Among the hippos',
      category: 'nature',
      caption: 'Water, shadow, and wild rhythm right at dusk.',
      sample: true
    },
    {
      id: 'p5',
      src: '1578843367337-5fa6589690e3',
      title: 'Crowned bird',
      category: 'nature',
      caption: 'Small posture, full dignity — details people walk past.',
      sample: true
    },
    {
      id: 'p6',
      src: '1581918629062-2b6cfdd04060',
      title: 'Lone tree',
      category: 'nature',
      caption: 'Open sky making room for one honest shape.',
      sample: true
    },
    {
      id: 'p7',
      src: '1551357176-7d517a48c209',
      title: 'Standing outdoors',
      category: 'portraits',
      caption: 'Natural light, calm eyes, zero forced grin.',
      sample: true
    },
    {
      id: 'p8',
      src: '1567500789774-f8e6271d6d61',
      title: 'Portrait in grey',
      category: 'portraits',
      caption: 'When colour steps back, presence steps forward.',
      sample: true
    },
    {
      id: 'p9',
      src: '1551357176-cef3fa140606',
      title: 'Still water',
      category: 'weddings',
      caption: 'A quiet pause — placeholder until real wedding frames are added.',
      sample: true
    },
    {
      id: 'p10',
      src: '1588222188836-a10b919573ee',
      title: 'In the grass',
      category: 'weddings',
      caption: 'Soft light and movement — sample slot for wedding stories.',
      sample: true
    },
    {
      id: 'p11',
      src: '1557040640-9ae9fb23e085',
      title: 'On the road',
      category: 'ministry',
      caption: 'Outreach and travel — sample slot for ministry moments.',
      sample: true
    },
    {
      id: 'p12',
      src: '1540845769673-458a6dbaa612',
      title: 'Gathering light',
      category: 'ministry',
      caption: 'Shared tables and unhurried fellowship — sample frame.',
      sample: true
    },
    {
      id: 'p13',
      src: '1583140311890-080463e25966',
      title: 'Open horizon',
      category: 'events',
      caption: 'Wide context before moving in close for the emotion.',
      sample: true
    }
  ],

  /**
   * Featured editorial stories on photos.html
   */
  stories: [
    {
      id: 's1',
      label: 'Featured story 01 · Sample',
      category: 'ministry',
      color: 'pink',
      title: 'Before the microphone turns on',
      text: 'The strongest ministry frames rarely happen on the bright stage. They live in a quiet prayer backstage, hands greeting at the door, and people truly showing up for each other.',
      src: '1557040640-9ae9fb23e085',
      alt: 'Road ahead — sample ministry story image',
      sample: true
    },
    {
      id: 's2',
      label: 'Featured story 02 · Sample',
      category: 'weddings',
      color: 'blue',
      title: 'The half-second after the laugh',
      text: 'Weddings move fast. My job is to stay close enough to catch what passes between vows — a parent exhaling, a glance across the room, the joy nobody remembers posing for.',
      src: '1588222188836-a10b919573ee',
      alt: 'Golden grass in soft light — sample wedding story image',
      sample: true
    },
    {
      id: 's3',
      label: 'Featured story 03 · Sample',
      category: 'nature',
      color: 'lime',
      title: 'What Jinja light teaches you',
      text: 'Nature never asks to be retouched. Shooting birds, water, trees, and shifting weather sharpened the way I see skin tones, shadows, and patience at every human event.',
      src: '1578843367337-5fa6589690e3',
      alt: 'Crowned bird standing tall — sample nature story image',
      sample: true
    }
  ],

  /**
   * Films & Reels for films.html.
   * Set `embedUrl` (YouTube embed URL, Vimeo embed URL, or MP4 path)
   * when real reels are ready!
   */
  films: [
    {
      id: 'f1',
      title: 'Featured Student Reel',
      type: 'events',
      duration: 'Reel slot',
      year: 'Upcoming',
      summary: 'A montage of raw moments, sound, and movement — ready to embed as soon as the cut is finalized.',
      poster: '1606111267467-0f91f27e979d',
      embedUrl: '',
      featured: true,
      sample: true
    },
    {
      id: 'f2',
      title: 'Event Highlights',
      type: 'events',
      duration: 'Slot ready',
      year: 'Coming soon',
      summary: 'Celebrations, graduations, and gatherings cut to feel like being back in the room.',
      poster: '1583140311890-080463e25966',
      embedUrl: '',
      sample: true
    },
    {
      id: 'f3',
      title: 'Ministry Stories',
      type: 'ministry',
      duration: 'Slot ready',
      year: 'Coming soon',
      summary: 'Short documentary-style edits honoring worship, service, and community voices.',
      poster: '1557040640-9ae9fb23e085',
      embedUrl: '',
      sample: true
    },
    {
      id: 'f4',
      title: 'Nature in Motion',
      type: 'nature',
      duration: 'Slot ready',
      year: 'Coming soon',
      summary: 'Water, wind, birds, and open light — visual studies filmed between assignments.',
      poster: '1551357176-cef3fa140606',
      embedUrl: '',
      sample: true
    },
    {
      id: 'f5',
      title: 'Wedding Day Teaser',
      type: 'events',
      duration: 'Slot ready',
      year: 'Coming soon',
      summary: 'Quiet morning prep through evening dance floor, focused on real sound and emotion.',
      poster: '1588222188836-a10b919573ee',
      embedUrl: '',
      sample: true
    },
    {
      id: 'f6',
      title: 'Behind the Lens — Practice Cuts',
      type: 'behind',
      duration: 'Slot ready',
      year: 'Victoria University',
      summary: 'Framing experiments, lighting tests, and editing studies from my videography coursework.',
      poster: '1567500789774-f8e6271d6d61',
      embedUrl: '',
      sample: true
    }
  ],

  /**
   * Art & Design gallery for art.html.
   * Each entry can be upgraded to a real image by setting `image: 'images/...'`.
   * While `image` is empty, clean artistic CSS/SVG specimen cards render instead.
   */
  artworks: {
    paintings: [
      {
        id: 'pt1',
        title: 'Untitled Study I — Electric Horizon',
        medium: 'Canvas slot · Add real medium & size',
        note: 'Sample visual standing in for a custom painting.',
        palette: ['#2b3cff', '#ff6a1a', '#ffd21f', '#14102b'],
        pattern: 'horizon',
        image: '',
        sample: true
      },
      {
        id: 'pt2',
        title: 'Untitled Study II — Sky in a Puddle',
        medium: 'Canvas slot · Add real medium & size',
        note: 'Inspired by reflection and quiet light after rain.',
        palette: ['#14102b', '#2b3cff', '#ff2e84', '#c8f53c'],
        pattern: 'ripple',
        image: '',
        sample: true
      },
      {
        id: 'pt3',
        title: 'Untitled Study III — Warm Gathering',
        medium: 'Canvas slot · Add real medium & size',
        note: 'Sample slot for commissioned portrait or textured piece.',
        palette: ['#ff6a1a', '#ff2e84', '#ffd21f', '#fffdf8'],
        pattern: 'bloom',
        image: '',
        sample: true
      },
      {
        id: 'pt4',
        title: 'Untitled Study IV — Still Leaves',
        medium: 'Canvas slot · Add real medium & size',
        note: 'Sample slot for botanical or nature-led painting.',
        palette: ['#c8f53c', '#14102b', '#2b3cff', '#ffd21f'],
        pattern: 'canopy',
        image: '',
        sample: true
      }
    ],
    logos: [
      {
        id: 'lg1',
        title: 'Wordmark Specimen A',
        clientType: 'Sample identity slot',
        note: 'Clean typographic mark built for print and phone screens.',
        mark: 'ace',
        bg: '#14102b',
        fg: '#c8f53c',
        fontStyle: 'lower',
        image: '',
        sample: true
      },
      {
        id: 'lg2',
        title: 'Lettermark Specimen B',
        clientType: 'Sample identity slot',
        note: 'Compact monogram slot for stickers, watermarks, and avatars.',
        mark: 'AE',
        bg: '#2b3cff',
        fg: '#ffffff',
        fontStyle: 'caps',
        image: '',
        sample: true
      },
      {
        id: 'lg3',
        title: 'Wordmark Specimen C',
        clientType: 'Sample identity slot',
        note: 'Expressive display pairing for creative or youth-led brands.',
        mark: 'KIN',
        bg: '#ff2e84',
        fg: '#ffd21f',
        fontStyle: 'tight',
        image: '',
        sample: true
      },
      {
        id: 'lg4',
        title: 'Wordmark Specimen D',
        clientType: 'Sample identity slot',
        note: 'Bold editorial wordmark slot ready for a real client logo.',
        mark: 'nile.',
        bg: '#ffd21f',
        fg: '#14102b',
        fontStyle: 'serifish',
        image: '',
        sample: true
      }
    ],
    posters: [
      {
        id: 'ps1',
        title: 'Event Poster Layout',
        tag: 'Sample poster',
        headline: 'NIGHT OF LIGHT',
        sub: 'Poster slot · Replace with real client artwork',
        bg: '#2b3cff',
        accent: '#c8f53c',
        fg: '#ffffff',
        image: '',
        sample: true
      },
      {
        id: 'ps2',
        title: 'Ministry Gathering Sheet',
        tag: 'Sample poster',
        headline: 'COME AS YOU ARE',
        sub: 'Poster slot · Replace with real event poster',
        bg: '#ff6a1a',
        accent: '#14102b',
        fg: '#14102b',
        image: '',
        sample: true
      },
      {
        id: 'ps3',
        title: 'Creative Showcase Flyer',
        tag: 'Sample poster',
        headline: 'LOOK AGAIN.',
        sub: 'Poster slot · Replace with real print or social flyer',
        bg: '#ff2e84',
        accent: '#ffd21f',
        fg: '#ffffff',
        image: '',
        sample: true
      },
      {
        id: 'ps4',
        title: 'Minimal Announcement',
        tag: 'Sample poster',
        headline: 'STILL & MOTION',
        sub: 'Poster slot · Replace with real typography piece',
        bg: '#14102b',
        accent: '#ff6a1a',
        fg: '#fffdf8',
        image: '',
        sample: true
      }
    ]
  },

  /**
   * Services for services.html
   */
  services: [
    {
      id: 'photo',
      serviceParam: 'Photography',
      title: 'Photography',
      color: 'blue',
      summary: 'Calm, observant coverage for ministries, weddings, celebrations, portraits, and nature.',
      includes: [
        'Full event or session coverage in natural and ambient light',
        'Candid storytelling — real reactions over stiff posing',
        'Carefully selected and edited high-resolution gallery',
        'Web-ready copies sized for WhatsApp and social sharing'
      ]
    },
    {
      id: 'video',
      serviceParam: 'Videography',
      title: 'Videography',
      color: 'pink',
      summary: 'Highlight films and story-driven motion edits. I am currently studying videography at Victoria University, sharpening this craft on every shoot.',
      includes: [
        'Event, wedding, and ministry motion coverage',
        'Story-led editing focused on rhythm and real sound',
        'Social-ready vertical or widescreen exports by request',
        'Honest scope agreed up front before shoot day'
      ]
    },
    {
      id: 'editing',
      serviceParam: 'Editing',
      title: 'Photo & Video Editing',
      color: 'tang',
      summary: 'Bringing coherence, warmth, and honest colour to footage and images you already have.',
      includes: [
        'Natural photo retouching and colour balancing',
        'Culling and organizing large event sets',
        'Short highlight cuts, pacing, and clean audio polish',
        'Consistent visual tone across your whole album'
      ]
    },
    {
      id: 'studio',
      serviceParam: 'Studio shoot',
      title: 'Studio Shoots',
      color: 'ink',
      summary: 'Focused portrait and creative sessions booked in advance with intentional lighting and calm direction.',
      includes: [
        'Pre-session conversation on mood, outfits, and goals',
        'Guided posing that still feels natural to you',
        'Edited portraits ready for prints, profiles, or releases',
        'Booked by appointment in Jinja'
      ]
    },
    {
      id: 'brand',
      serviceParam: 'Brand design',
      title: 'Brand Design',
      color: 'sun',
      summary: 'Simple, recognizable logos, event posters, and visual identities that work cleanly on flyers and phones.',
      includes: [
        'Wordmarks and lettermarks with real legibility',
        'Posters and flyers for ministries, launches, and events',
        'Colour and typography direction you can actually reuse',
        'Print-ready and digital file handoff'
      ]
    },
    {
      id: 'painting',
      serviceParam: 'Custom painting',
      title: 'Custom Paintings',
      color: 'lime',
      summary: 'One-of-a-kind hand-painted pieces made around your space, story, or gift.',
      includes: [
        'Concept chat on subject, palette, mood, and size',
        'Progress check-in before final finishing touches',
        'Careful finishing built to live on your wall',
        'Timeline agreed before painting begins'
      ]
    },
    {
      id: 'addons',
      serviceParam: 'Tents or decor',
      title: 'Event Add-ons',
      color: 'blue',
      summary: 'Practical extras to help your day come together under one roof — tents, equipment, and decorators.',
      includes: [
        'Event tents arranged to fit your guest count and venue',
        'Supporting event equipment as needed',
        'Coordinated decorating team for a cohesive look',
        'Paired easily with photo or video coverage'
      ]
    }
  ],

  /**
   * Package structure — NO invented prices. All marked "Price on request".
   */
  packages: [
    {
      name: 'Essential',
      price: 'Price on request',
      tag: 'Sample tier · Customize freely',
      color: 'lime',
      bestFor: 'Portraits, short ministry sessions, small gatherings, or single logo/poster requests.',
      items: [
        'Single core service (photo, studio, editing, or design)',
        'Focused session time agreed up front',
        'Curated edited delivery',
        'Simple WhatsApp check-in from start to handoff'
      ]
    },
    {
      name: 'Full Story',
      price: 'Price on request',
      tag: 'Sample tier · Customize freely',
      color: 'blue',
      featured: true,
      bestFor: 'Weddings, full-day events, conferences, and deeper brand projects.',
      items: [
        'Extended photography and/or videography coverage',
        'Pre-event planning call to align the shot list',
        'Full edited gallery with natural colour treatment',
        'Optional posters or teaser edits added on'
      ]
    },
    {
      name: 'Complete Event',
      price: 'Price on request',
      tag: 'Sample tier · Customize freely',
      color: 'pink',
      bestFor: 'When you want visuals plus setup coordinated in one conversation.',
      items: [
        'Photo & video coverage tailored to your schedule',
        'Event add-ons: tents, equipment, and decorators',
        'Coordinated event poster & visual assets',
        'Custom quote built around venue, date, and headcount'
      ]
    }
  ],

  /**
   * Honest FAQs — zero invented turnaround days, deposit %, or refund rules.
   */
  faqs: [
    {
      q: 'How much do your services cost?',
      a: 'Every project is priced after we talk through the date, location, hours, and what you need delivered. Send a quick message on the Book page and I will reply with a clear quote — no surprise add-ons.'
    },
    {
      q: 'Are you available outside Jinja?',
      a: 'I am based in Jinja, Uganda. Travel to nearby towns, Kampala, or further out is arranged case by case depending on my schedule and transport costs. Just include your venue when you message.'
    },
    {
      q: 'How does your Victoria University schedule affect bookings?',
      a: 'I am currently a videography student at Victoria University, so weekday shoots are scheduled around classes and exams. Weekends and holidays fill earliest — reach out as soon as you have a date in mind.'
    },
    {
      q: 'Can I book tents, equipment, or decorators without photography?',
      a: 'Yes, or you can bundle them together with photography and videography so everything feels coordinated. Share your venue and guest count on the Book page and we will map it out.'
    },
    {
      q: 'How long does it take to receive edited photos, films, or paintings?',
      a: 'Exact delivery dates depend on the size of the event, editing scope, or drying time for a custom painting. We agree on a realistic delivery timeline before the project starts.'
    },
    {
      q: 'How do I reserve a date or commission a piece?',
      a: 'Start with a message through the Book page (or WhatsApp once the number is added). Once we agree on the details, price, and date, I will share the exact booking confirmation steps directly with you.'
    }
  ],

  /**
   * 10-year timeline — strictly grounded in facts provided by the user.
   * No invented years, clients, or awards.
   */
  timeline: [
    {
      label: 'Chapter 01',
      title: 'Learning to notice what others miss',
      color: 'blue',
      text: 'Roughly ten years ago I began paying closer attention — light resting on a leaf, quiet reactions at the edge of a crowd, moments nobody rehearsed. That instinct became the root of everything I make.'
    },
    {
      label: 'Chapter 02',
      title: 'Photography grows into multiple crafts',
      color: 'pink',
      text: 'Along the way my eye expanded beyond still photos into photo and video editing, studio shoots, brand design (logos and posters), custom paintings, and event support with tents, equipment, and decorators.'
    },
    {
      label: 'Chapter 03',
      title: 'Studying videography at Victoria University',
      color: 'tang',
      text: 'I am currently studying videography at Victoria University — still learning, still asking questions, and bringing sharper structure, sound, and motion storytelling back into every project I shoot.'
    },
    {
      label: 'Today',
      title: 'Ace, based in Jinja',
      color: 'lime',
      text: 'I work across ministries, weddings, celebrations, and commissioned art from Jinja, Uganda — staying raw, close to nature, and committed to capturing what actually felt true.'
    }
  ]
};

