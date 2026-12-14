import type { Copy } from './copy.es';

/**
 * English copy. Source: "Jomaze – Master content document" (ES/EN).
 * Internal notes from the document (e.g. "proposed", "must be reviewed") are not
 * published; they are tracked in README.md as open items.
 */
export const en: Copy = {
  meta: {
    siteName: 'Jomaze',
    tagline: 'Philosophy, Storytelling & Critical Thinking',
    description:
      'Online philosophical counselling in Spanish and English for adults living between cultures, and media-literacy guidance for parents and educators. With Josefina Mata Zetina. Free 20-minute first conversation.',
  },

  nav: {
    services: 'Services',
    practice: 'Philosophical Counselling',
    media: 'Philosophy, Parenting & Media Literacy',
    mediaShort: 'Parenting & Media',
    workshops: 'Workshops',
    about: 'About',
    approach: 'Approach',
    fees: 'Fees',
    faq: 'FAQs',
    faqShort: 'FAQs',
    contact: 'Booking & Contact',
    contactShort: 'Contact',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    langSwitch: 'Leer en español',
    home: 'Home',
  },

  cta: {
    book: 'Book a free 20-minute conversation',
    explore: 'Explore services',
    workshops: 'View upcoming workshops',
    write: 'Contact Josefina',
    fees: 'View fees',
    more: 'Read more',
    allFaq: 'See all FAQs',
    about: 'Meet Josefina',
    approach: 'See the approach',
  },

  bookingMailSubject: 'Introductory conversation',

  disclaimer:
    'Philosophical counselling is not psychotherapy, diagnosis or clinical treatment. It does not replace psychological, psychiatric or medical care, or emergency services.',

  footer: {
    about:
      'Philosophical counselling, dialogue and media literacy. International online sessions · In-person workshops in Munich and the surrounding area.',
    explore: 'Services',
    practice: 'Jomaze',
    contact: 'Contact',
    legal: 'Legal',
    terms: 'Booking & Cancellation Terms',
    recordings: 'Recordings & Consent',
    privacy: 'Datenschutzerklärung / Privacy Policy',
    impressum: 'Impressum (Legal Notice)',
    rights: 'All rights reserved.',
    emailLabel: 'Email',
    locationLabel: 'Location',
    location: 'Wolfratshausen, Bavaria, Germany',
  },

  draftNote:
    'Draft: this text is pending legal review and completion of the details shown in square brackets.',

  home: {
    title: 'Jomaze · Philosophical counselling for life between cultures',
    eyebrow: 'Philosophy, Storytelling & Critical Thinking',
    h1: 'Living between cultures raises big questions. You don’t have to think them through alone.',
    lead:
      'Philosophical counselling for adults, especially Mexicans building a life outside Mexico. In a 90-minute online conversation, in Spanish or English, we look at a decision, a change, or a question about who you are and where you belong. Not therapy and not coaching: a dialogue that helps you see your situation more clearly.',
    howLink: 'How it works',
    forEyebrow: 'Who it’s for',
    forTitle: 'Does this sound familiar?',
    doors: [
      {
        title: 'You are building a life outside your home country',
        situations: [
          'You face a decision or a change and keep going round in circles.',
          'You feel between two places, and not fully at home in either.',
          'Your identity, language or values feel different since you moved.',
          'You want to think it through in Spanish, with someone who has lived it too.',
        ],
        help: 'Philosophical counselling: 90-minute online dialogues to examine your question, the assumptions behind it and the options you may not have seen. No migration story needed: any adult with a question about their life is welcome.',
      },
      {
        title: 'You raise or teach children in a world of screens',
        situations: [
          'You are unsure whether to ban screens, allow them, or find a middle way.',
          'You would like to talk with children about what they watch, play and share.',
          'You want tools to grow critical and creative thinking at home or in class.',
        ],
        help: 'Guidance and workshops that use philosophy for children, film and storytelling to understand how images and platforms work, and to talk about them together.',
      },
    ],
    howEyebrow: 'How it works',
    howTitle: 'From your question to a clearer view',
    howSteps: [
      ['Free 20-minute conversation', 'We talk about your question and see whether this space is right for you.'],
      ['90-minute dialogue, online', 'We frame your question and examine it through questions, thought experiments, stories and film.'],
      ['What you leave with', 'A clearer question, the assumptions behind it, and new ways of looking at your situation. You decide whether and when to continue.'],
    ],
    isLabel: 'It is',
    is: 'A structured dialogue with someone who thinks alongside you, rooted in philosophy.',
    isntLabel: 'It isn’t',
    isnt: 'Therapy, diagnosis, or coaching with ready-made answers.',
    aboutEyebrow: 'About',
    aboutTitle: 'Josefina Mata Zetina',
    aboutText:
      'Philosophical consultant, filmmaker and Gender and Media specialist. My academic and professional path has taken me across Mexico, Spain, the United States, the United Kingdom and Germany. My approach is shaped by both my areas of specialisation and my own experience of living across cultures.',
    aboutMigration:
      'I have lived migration myself, across five countries. That experience shapes how I listen to people building a life between cultures.',
    aboutQuote:
      'My intention is to help adults, families and communities become conscious participants in the narratives they inhabit and in the future they help shape.',
    workshopsEyebrow: 'Workshops',
    workshopsTitle: 'Thematic philosophical workshops',
    feesEyebrow: 'Fees',
    feesTitle: 'Introductory fees',
    faqEyebrow: 'FAQs',
    faqTitle: 'Before we begin',
    contactTitle: 'Would you like to explore a question, join a workshop or discuss a collaboration?',
    closingKicker: 'Thinking differently changes the way we inhabit the world.',
    closingTitle: 'Is there a question you keep coming back to?',
    closingText: 'Start with a free 20-minute conversation.',
  },

  areas: {
    practice: {
      title: 'Philosophical Counselling for Adults',
      text: [
        'A space for dialogue in which to explore life questions, transitions, decisions, identity, belonging, relationships, values and ways of understanding personal experience.',
        'It is particularly intended for Mexicans living outside Mexico who are navigating migration, adaptation, bicultural identity or a renewed sense of belonging. A migration experience is not a requirement: the space is open to any adult interested in thinking philosophically about their life.',
      ],
      topics: ['Life questions', 'Transitions & decisions', 'Identity & belonging', 'Relationships & values'],
    },
    media: {
      title: 'Philosophy, Parenting & Media Literacy',
      text: [
        "Support for parents and educators who want to develop a more conscious relationship with children's media and digital environments.",
        'The answer is neither prohibition without dialogue nor unrestricted acceptance without guidance. It is about understanding how images, narratives and platforms work, discussing their effects and cultivating critical, creative and caring thinking.',
      ],
      integrates:
        'This approach brings together philosophy for children, playful philosophy, storytelling, film and media literacy.',
      topics: ['Philosophy for children', 'Playful philosophy', 'Storytelling', 'Film', 'Media literacy'],
    },
  },

  practicePage: {
    title: 'Philosophical Counselling for Adults',
    description:
      'A space for dialogue to explore life questions, transitions, decisions, identity and belonging. Particularly for Mexicans living outside Mexico.',
    eyebrow: 'Philosophical counselling',
    formatTitle: 'Format',
    format: [
      ['Individual session', '90 minutes, online, booked in advance.'],
      ['Introductory conversation', '20 minutes, free of charge, to understand your enquiry and consider whether this space is appropriate.'],
      ['Languages', 'Primarily Spanish and English.'],
    ],
    whyTitle: 'Living across cultures',
    why:
      'I have experienced migration from different perspectives: as a teenager moving between cities and cultural environments, as a student crossing borders, as a partner in a binational family and as a mother raising children biculturally. These experiences inform my interest in identity, belonging, language, perspective, difference and meaning-making.',
  },

  mediaPage: {
    title: 'Philosophy, Parenting & Media Literacy',
    description:
      "Support for parents and educators who want a more conscious relationship with children's media and digital environments.",
    eyebrow: 'Parents & educators',
    whyTitle: 'Knowledge, conversation and guidance',
    why: [
      'My background in filmmaking and Gender and Media, together with my experience as an audiovisual creator, film educator and founder of the international festival Imperfectu, informs my work in media literacy.',
      'As a mother of two children growing up in the digital age, I do not believe that simply banning screens is enough, nor that accepting their presence without guidance is responsible. We need knowledge, conversation, guidance and critical thinking.',
    ],
    integratesTitle: 'What the approach brings together',
  },

  about: {
    title: 'About',
    description:
      'Josefina Mata Zetina: philosophical consultant, filmmaker and Gender and Media specialist whose path spans Mexico, Spain, the United States, the United Kingdom and Germany.',
    eyebrow: 'About',
    h1: 'Josefina Mata Zetina',
    role: 'Philosophical consultant, filmmaker and Gender and Media specialist',
    bio: [
      'I am Josefina Mata Zetina, a philosophical consultant, filmmaker and Gender and Media specialist. My academic and professional path has taken me across Mexico, Spain, the United States, the United Kingdom and Germany. My approach is shaped by both my areas of specialisation and my own experience of living across cultures.',
      'My migration story began at the age of 15, when I moved with my family from Coatzacoalcos to Tijuana. At 18, I moved to Madrid to study for a BA in Philosophy at the Complutense University of Madrid. I later moved to New York to study Filmmaking and Cinematography at the New York Film Academy, and then to Brighton to complete an MA in Gender and Media at the University of Sussex. I subsequently moved to Munich after marrying a German national. Later, our family life developed between Berlin and Tijuana; my two children were born in Berlin.',
      'I have experienced migration from different perspectives: as a teenager moving between cities and cultural environments, as a student crossing borders, as a partner in a binational family and as a mother raising children biculturally. These experiences inform my interest in identity, belonging, language, perspective, difference and meaning-making.',
      'My philosophical education is complemented by training in philosophical counselling, philosophy for children, playful philosophy and thinking skills. In this field, I have studied with Angélica Sátiro and Ellen Duthie (Wonder Ponder), whose approaches have given me powerful tools for creating spaces for thinking through play, questions and imagination.',
      'My background in filmmaking and Gender and Media, together with my experience as an audiovisual creator, film educator and founder of the international festival Imperfectu, informs my work in media literacy. As a mother of two children growing up in the digital age, I do not believe that simply banning screens is enough, nor that accepting their presence without guidance is responsible. We need knowledge, conversation, guidance and critical thinking.',
    ],
    quote:
      'My intention is to help adults, families and communities become conscious participants in the narratives they inhabit and in the future they help shape.',
    journeyTitle: 'A path across cultures',
    journey: [
      ['Coatzacoalcos', 'Where it began'],
      ['Tijuana', 'At 15'],
      ['Madrid', 'Philosophy, Complutense University'],
      ['New York', 'New York Film Academy'],
      ['Brighton', 'MA Gender and Media, University of Sussex'],
      ['Munich', 'A binational family'],
      ['Berlin & Tijuana', 'My two children are born in Berlin'],
    ],
    educationTitle: 'Education',
    education: [
      "MA in Gender and Media, University of Sussex, Brighton, UK (2012). Scholarship from Mexico's National Council for Science and Technology (CONACYT).",
      'BA in Philosophy, Complutense University of Madrid, Spain (2007).',
      'Diploma in Filmmaking and Cinematography, New York Film Academy, New York (2008–2010).',
      'Diploma in Philosophical Counselling, Universidad Latina de México / Piénsalo Bien (2023).',
      'Diploma in Thinking Skills, CECAPFI (2025).',
      'Diploma in Philosophical Practice, CECAPFI (in progress).',
      'International Baccalaureate Diploma, CETYS University, Tijuana (2002).',
      'Further training: Philosophy of Stories, Wonder Ponder Academy (2024–2025); Playful Philosophy, Casa Creativa (2023–2024); Latin American Philosophy, Pensar Liberado (2023).',
    ],
    experienceTitle: 'Selected experience',
    experience: [
      'Filmmaker and videographer on projects in Mexico, Germany, the United States and the UK (2011–2021), producing and editing videos for educational and cultural contexts.',
      'Founder and Director General of Imperfectu: International Film and Gender Studies Festival, Tijuana (2013–2020).',
      'Film Directing lecturer at La Caja Galería, Tijuana (2019), and Film History lecturer at CUT University of Tijuana (2014).',
      'Co-founder and brand co-designer of Berlin 89, Tijuana (2020–2024).',
      'Social Media Moderator at Arvato Bertelsmann (2016); Spanish-language Style Transfer Editor for DeepL (2024).',
      'Administrative and Marketing Assistant for Danielle LaSusa PhD, LLC, a philosophical practice (2025–present).',
      'Jiu-jitsu instructor and administrative support at Sportschule Kubis.',
      'Speaker at academic and cultural events in Mexico and the United States.',
    ],
    languagesTitle: 'Languages',
    languages: 'Spanish (native), English (fluent), German (Goethe Certificate B2) and French (DELF B2).',
  },

  approach: {
    title: 'Approach',
    description:
      'A methodology grounded in philosophical dialogue and adapted to the topic, context and needs of each person or group.',
    eyebrow: 'Approach',
    h1: 'A process grounded in philosophical dialogue',
    intro:
      'My methodology is grounded in philosophical dialogue and adapted to the topic, context and needs of each person or group. I do not work from a universal formula: my approach is shaped by my education and experience in philosophy, Gender and Media, filmmaking, storytelling, philosophy for children and playful philosophy.',
    stepsTitle: 'A process may include',
    steps: [
      ['Orientation', 'An introductory conversation to understand the enquiry and consider whether this space is appropriate.'],
      ['Framing', 'Clarifying the question or topic to be explored.'],
      ['Dialogue', 'Questions, listening, exercises, thought experiments, storytelling, philosophical references and audiovisual resources.'],
      ['Reflection', 'Identifying assumptions, tensions, contradictions and new perspectives.'],
      ['Continuity', 'Deciding, if desired, which questions or themes may be worth revisiting.'],
    ],
  },

  workshops: {
    title: 'Thematic Philosophical Workshops',
    description:
      '90-minute gatherings focused on a particular question or theme. Online and, when announced, in person in and around Munich.',
    eyebrow: 'Workshops',
    h1: 'Thematic Philosophical Workshops',
    intro:
      '90-minute gatherings focused on a particular question or theme. They are offered online and, when announced, in person in Munich and the surrounding area. Small groups are recommended to encourage participation.',
    topicsTitle: 'Topics for adults and parents',
    topics: [
      'The Role of Music in Philosophical Practice.',
      'The Role of Film in Philosophical Practice.',
      'Epoché as a Prelude to Philosophical Practice (suspension of judgement).',
      'From Sartre\'s "Hell Is Other People" to "Listening from the Heart" in the work of Carlos Lenkersdorf.',
    ],
    featureEyebrow: 'Workshop description',
    featureTitle: 'From Sartre to Lenkersdorf',
    feature: [
      "We begin with Sartre's account of the other's gaze and the tension between how I am perceived and who I am. We explore how the gaze can turn us into objects and how we may become trapped in the image we imagine others have of us.",
      'We then introduce listening through Carlos Lenkersdorf\'s reflections on Tojolabal thought: moving from imagining what the other thinks of me to listening to what they actually express. Dialogue opens the possibility of recognising the other as a subject and creating a "we" without erasing individual difference.',
      'This is not presented as a refutation of Sartre, but as a different possibility for relating to others.',
    ],
    inPersonTitle: 'In person',
    inPerson:
      'In-person gatherings take place in Munich and the surrounding area. Dates, venues, topics and prices will be announced for each event.',
    upcomingTitle: 'Upcoming workshops',
    upcoming: 'Upcoming dates will be announced here. Write to me if you would like to be notified or to suggest a topic for your group.',
  },

  fees: {
    title: 'Fees',
    description:
      'Introductory fees for individual sessions, packages and workshops. Free 20-minute introductory conversation.',
    eyebrow: 'Fees',
    h1: 'Introductory fees',
    europe: 'Europe',
    mexico: 'Mexico',
    items: [
      {
        name: 'Individual session',
        detail: 'Philosophical counselling · 90 min',
        eur: '€65',
        mxn: 'MXN 1,300',
        note: '',
      },
      {
        name: 'Three-session package',
        detail: 'Philosophical counselling · 3 × 90 min',
        eur: '€180',
        mxn: 'MXN 3,600',
        note: 'Valid for three months.',
        featured: true,
      },
      {
        name: 'Online workshop',
        detail: '90 min · per participant',
        eur: '€20',
        mxn: 'MXN 400',
        note: '',
      },
    ],
    inPersonName: 'In-person workshop in Munich and surroundings',
    inPersonPrice: '€30–35 per participant',
    inPersonNote: 'Depending on venue, materials and group size.',
    freeName: 'Introductory conversation',
    freeDetail: '20 minutes',
    freePrice: 'Free of charge',
    paymentTitle: 'Payment',
    payment:
      "Payment is made in advance. Payment methods: Stripe, PayPal or bank transfer, depending on availability and the client's location.",
    termsLink: 'Booking & Cancellation Terms',
  },

  faq: {
    title: 'FAQs',
    description: 'Answers about philosophical counselling, sessions, languages, booking and recordings.',
    eyebrow: 'FAQs',
    h1: 'Frequently asked questions',
    items: [
      ['What is philosophical counselling?', 'A dialogue-based space to examine questions, beliefs, values, decisions and everyday situations. It does not provide ready-made answers; it encourages exploration and new perspectives.'],
      ['Is it psychotherapy?', 'No. It is not therapy or clinical treatment and does not replace professional healthcare.'],
      ['Do I need philosophical knowledge?', 'No. Curiosity and a willingness to think are enough.'],
      ['How long is a session?', '90 minutes; the introductory conversation lasts 20 minutes.'],
      ['Which languages do you work in?', 'Primarily Spanish and English.'],
      ['Are sessions online?', 'Yes. In-person workshops are also announced in Munich and the surrounding area.'],
      ['Can I book a single session?', 'Yes; there is no requirement to purchase a package.'],
      ['How do I know if it is right for me?', 'You can request the free introductory conversation.'],
      ['Are sessions recorded?', 'Only with prior express consent. Separate video and audio options are available, and you may also choose an unrecorded session. See the recordings section.'],
    ],
    recordingsLink: 'Recordings & Consent',
  },

  contact: {
    title: 'Booking & Contact',
    description:
      'Book a free 20-minute introductory conversation or a 90-minute session. International online sessions and in-person workshops in and around Munich.',
    eyebrow: 'Booking & contact',
    h1: 'Would you like to explore a question?',
    intro: 'Would you like to explore a question, join a workshop or discuss a collaboration?',
    bookingTitle: 'Booking',
    booking: [
      'Individual sessions last 90 minutes and require advance booking.',
      'The introductory conversation lasts 20 minutes and is free of charge.',
    ],
    bookingPending:
      'Online booking will be available soon. In the meantime, write to me and we will find a time.',
    detailsTitle: 'Contact',
    emailLabel: 'Email',
    locationLabel: 'Location',
    location: 'Wolfratshausen, Bavaria, Germany',
    formatLabel: 'Format',
    format: 'Online for international clients; in-person workshops in Munich and the surrounding area.',
    sessionsLine: 'International online sessions · In-person workshops in Munich and the surrounding area.',
  },

  legal: {
    terms: { intro: '', title: 'Booking, Cancellation & Terms', description: 'Booking, cancellation and rescheduling terms for sessions and workshops.' },
    recordings: { intro: '', title: 'Recordings, Confidentiality & Use of Material', description: 'Recording options, consent and confidential use of session material.' },
    privacy: { intro: '', title: 'Confidentiality & Privacy', description: 'How confidentiality and personal data are handled at Jomaze.' },
    impressum: { title: 'Impressum (Legal Notice)', intro: 'Legal notice under German law, published in German.', description: 'Legal notice (Impressum) for Jomaze under German law.' },
  },

  notFound: {
    title: 'Page not found',
    text: 'This page does not exist or has moved.',
    back: 'Back to home',
  },
};
