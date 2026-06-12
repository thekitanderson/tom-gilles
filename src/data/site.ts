/**
 * SINGLE SOURCE OF TRUTH for the Tom Gilles / Rad Assemblies site.
 * Edit copy, contact, taglines, SEO here — components read from this file only.
 *
 * Copy is canonical first-party material from content-source.md (Tom, 2026-06-11).
 * Verbatim quotes are marked. Do not add unverified biography or invented reach
 * numbers. Faith-forward by client directive (Q7).
 */

export const brand = {
  /** H1 — the person leads */
  name: 'Tom Gilles',
  /** H2 — the program */
  program: 'Rad Assemblies',
  /** RAD is an acronym; render caps */
  acronym: 'Realizing Audacious Dreams',
  programLine: 'The RAD Assemblies — Realizing Audacious Dreams',
  domain: 'radassemblies.com',
  // ── Booking / contact ──────────────────────────────────────────────
  bookingEmail: 'wordbigbird@hotmail.com',
  /**
   * Static-site form delivery. Paste a free Web3Forms access key (or a
   * Formspree form id) here at deploy. While empty, the form falls back to a
   * mailto: link so it is never broken. See README "Booking form".
   *   Web3Forms  -> set provider:'web3forms', key:'<access-key>'
   *   Formspree  -> set provider:'formspree', key:'<form-id>'
   */
  form: {
    provider: '' as '' | 'web3forms' | 'formspree',
    key: '',
  },
  /** Optional public phone. Leave '' to hide (default — Q: flag if Tom wants one). */
  phone: '',
} as const;

export const seo = {
  // Leads with the person; both entity terms present.
  title: 'Tom Gilles — Rad Assemblies | School Assembly Speaker & Evangelist',
  description:
    'Tom Gilles is a former world-record snowboarder turned evangelist and ' +
    'motivational speaker. Through Rad Assemblies he reaches over 100k young ' +
    'adults — daring them to realize audacious dreams and to ask God if He is real. ' +
    'Book Tom for your school assembly or event.',
  ogSiteName: 'Rad Assemblies',
  // og:image — replace with a real branded share image when available.
  ogImage: '/media/tom-gilles-rad-assemblies-school-assembly-speaker.jpg',
} as const;

export const hero = {
  // H1 / H2 set from brand. Hope/redemption tagline drawn from verified lines.
  tagline: 'Your superpower is how you respond.',
  positioning:
    'Former world-record snowboarder. Evangelist. Motivational school-assembly ' +
    'speaker reaching over 100k young adults across America.',
  primaryCta: { label: 'Book Tom', href: '#booking' },
  secondaryCta: { label: 'Watch Tom Speak', href: '#story' },
  // Media — full-bleed background. Video drops in as the primary; poster/photo
  // shows first paint and on reduced-motion. All files SEO-named.
  video: {
    mp4: '/media/tom-gilles-rad-assemblies-hero-loop.mp4',
    webm: '/media/tom-gilles-rad-assemblies-hero-loop.webm',
  },
  poster: '/media/tom-gilles-rad-assemblies-hero-poster.jpg',
  // Fallback still if the video is ever removed.
  fallbackImage: '/media/tom-gilles-rad-assemblies-gym-assembly.jpg',
} as const;

/** Verbatim approved positioning paragraph (content-source.md). */
export const positioningParagraph =
  'Tom zigzags across the United States speaking to over 100k young adults. He ' +
  'leads our next generation through the ups and downs of following their dreams, ' +
  'sharing his wisdom and helping people transform their response to life’s ' +
  'challenges. Tom believes that we cannot choose all of the things that happen ' +
  'to us, but we can choose how we react to them!';

/** First-party athletic accolades (content-source.md). Verified only. */
export const accolades = [
  'World-record bomb drop — the highest snowboard drop-in (65 ft)',
  'First snowboarder to do the loop',
  'Best trick at the U.S. Open',
  'Highest air in the half pipe for over 20 years',
] as const;

/** Story / testimony — Tom's canonical framing. */
export const story = {
  kicker: 'The Story',
  heading: 'From the top of the world to the end of himself — and back.',
  // Paragraphs paraphrase Tom's own words (content-source.md). Faith-forward.
  paragraphs: [
    'Tom grew up dyslexic and struggling in school. It took him time to figure ' +
      'out how his brain worked — and that understanding is ultimately what ' +
      'led to his success.',
    'A Midwest kid, Tom dreamed of one day becoming a professional snowboarder. ' +
      'He got everything he ever wanted. But through compromise, the dream turned ' +
      'into a nightmare. Seven years into touring the world, Tom found himself ' +
      'addicted, depressed, and alone. Something needed to change.',
    'His neighbor shared a quick testimony and the gospel, and challenged Tom to ' +
      'ask God to show up if He was real. God is real — and He healed Tom ' +
      'through His Holy Spirit. Freed from sin, Tom now carries that same dare to ' +
      'every audience he stands in front of: ask God if He’s real.',
  ],
  pullQuote: 'Obstacles are ultimately opportunities to overcome, and setbacks are setups for great comebacks.',
} as const;

/** Mission — first-person pitch to schools, faith-forward and honest. */
export const mission = {
  kicker: 'Why Schools Book Tom',
  heading: 'A message students remember — and a hope they can hold onto.',
  body: [
    'Principals, counselors, and youth leaders bring Tom in because students ' +
      'listen to him. He has lived the highs every kid is chasing and the crash ' +
      'that nobody warns them about, and he turns that story into a challenge they ' +
      'can use on Monday morning — about their attitude, their effort, their ' +
      'friends, and their choices.',
    'Tom speaks faith-forward, openly and credibly, in public schools across the ' +
      'country. His message meets students where they are on vaping, substances, ' +
      'bullying, kindness, and hope, and points them toward a future worth ' +
      'choosing. Audiences walk away knowing they were seen, valued, heard, and ' +
      'cared about.',
  ],
  cta: { label: 'Book Tom for your school', href: '#booking' },
} as const;

/** Speaking topics with ✔ takeaways (Leah device). Faith-forward block included. */
export const speakingTopics = [
  {
    label: 'Dreams',
    title: 'Realizing Audacious Dreams',
    blurb:
      'The RAD message in full — Tom’s snowboarding story becomes a ' +
      'blueprint for setting an audacious dream and committing to it when it gets hard.',
    takeaways: [
      'How to name a dream bigger than their fear',
      'Why commitment — not outcome — is the part they control',
      '“Mountains are a lot like dreams… the view is worth it.”',
    ],
  },
  {
    label: 'Resilience',
    title: 'Attitude, Effort & the Comeback',
    blurb:
      'Setbacks are setups for comebacks. Tom shows students that their response ' +
      'is the one thing nobody can take from them.',
    takeaways: [
      'Your superpower is how you respond',
      'There are only winners and learners — learn, and you win',
      'Our attitude and effort speak for themselves',
    ],
  },
  {
    label: 'Choices',
    title: 'Friends, Habits & the Hard Stuff',
    blurb:
      'An honest, age-appropriate look at the pressures students actually face ' +
      '— vaping, substances, bullying — and the power of kindness and hope.',
    takeaways: [
      'We choose our attitude, our dreams, and our team — choose wisely',
      'Practical ways to handle pressure and pick better friends',
      'Why kindness changes a room',
    ],
  },
  {
    label: 'Faith',
    title: 'I Dare You to Ask God if He’s Real',
    blurb:
      'Tom’s testimony and the Gospel, told openly — the heart of his ' +
      'evening and off-campus events, and the dare that changed his own life.',
    takeaways: [
      'Tom’s full testimony: addiction, the dare, and healing',
      'The Gospel presented clearly and personally',
      'An invitation to ask God to show up — and to live a life without regrets',
    ],
  },
] as const;

/** Second offering — Rad Coaching (adults / professionals). */
export const coaching = {
  kicker: 'Rad Coaching',
  heading: 'One-on-one coaching for adults and professionals.',
  body: [
    'Beyond the school stage, Tom works privately with adults, professionals, ' +
      'and athletes through Rad Coaching — transformational, business, and ' +
      'mindset coaching that gets to the root cause, builds real self-awareness, ' +
      'and helps you operate from a state of flow.',
    'This is not the assembly. It’s a one-on-one partnership for people ' +
      'ready to change how they show up — in their work, their goals, and ' +
      'their life.',
  ],
  cta: { label: 'Inquire about coaching', href: '#booking' },
  testimonials: [
    {
      quote:
        'If you are fortunate enough to get the opportunity to work with Tom, I ' +
        'can assure you that the transformational change in your life will far ' +
        'surpass anything that you can think possible. I have worked with multiple ' +
        'coaches, spending tens of thousands of dollars a year, to good success. ' +
        'But Tom is able to walk alongside you and get right down to the real root ' +
        'causes — and not just change your business or your mindset, but ' +
        'create transformational internal change so that you feel a state of flow. ' +
        'And most importantly, the ability to have self-awareness to know when ' +
        'you’re off track and how to adjust. Tom’s God-given gift is ' +
        'helping others to see their potential and help that come out.',
      name: 'Will Robins',
      role: 'PGA Professional',
    },
    {
      quote:
        'Tom has been an invaluable asset and friend in my athletic career. ' +
        'I’ve had a number of very important pivotal points in my career ' +
        'that have required a lot of thinking and planning, and Tom stepped right ' +
        'in at the perfect moment with years of lived-out knowledge and direction ' +
        'that spoke into where I was at. Having Tom as a solid pillar to lean on ' +
        'took a lot of weight off my shoulders and helped me realize that I ' +
        'don’t need to have everything figured out or held in control.',
      name: 'Dylan Cobern',
      role: 'Professional Big-Mountain MTB',
    },
  ],
} as const;

/** Assembly testimonials — named, attributed. Distinct from coaching above. */
export const testimonials = {
  kicker: 'What Educators Say',
  items: [
    {
      // Paraphrased impact + the approved clean line. No graphic detail (Q8).
      quote:
        'Students walk away from Tom’s assemblies feeling seen, valued, ' +
        'heard, and cared about. He connects with kids in a way that stays with ' +
        'them long after he leaves — which is why we have brought him back ' +
        'again and again.',
      name: 'Laura Bollan',
      role: 'former Director of Healthy Communities, Sarah Bush Lincoln Health Center',
    },
    {
      quote:
        'Tom has a great passion for evangelism and can reach kids through sports.',
      name: 'Erin Barry',
      role: 'Youth Director, FBC Monticello',
    },
  ],
} as const;

/** Press / one-sheet download. */
export const press = {
  kicker: 'For Bookers & Press',
  heading: 'Everything you need to bring Tom to your school.',
  body:
    'Download the one-page speaker sheet — Tom’s story, topics, and ' +
    'booking details in a single PDF you can forward internally.',
  oneSheet: {
    label: 'Download speaker one-sheet (PDF)',
    href: '/media/tom-gilles-rad-assemblies-speaker-one-sheet.pdf',
  },
} as const;

export const booking = {
  kicker: 'Book Tom',
  heading: 'Bring Tom to your school, church, or event.',
  body:
    'Tell Tom a little about your event and he’ll be in touch. For school ' +
    'assemblies, Gospel events, and one-on-one coaching alike, this is the place ' +
    'to start.',
  successMessage: 'Thanks — your message is on its way to Tom. He’ll be in touch soon.',
} as const;

/** Reusable signature lines (verbatim approved) for accents. */
export const signatureLines = [
  'Live a life without regrets.',
  'Full send!',
  'We get to choose our attitude, we get to choose our dreams, and we get to choose our team. Choose wisely: your future depends on it.',
  'We cannot choose all of the things that happen to us, but we can choose how we react to them.',
] as const;

export const nav = [
  { label: 'Story', href: '#story' },
  { label: 'Schools', href: '#mission' },
  { label: 'Topics', href: '#topics' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Book Tom', href: '#booking' },
] as const;
