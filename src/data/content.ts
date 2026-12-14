export type Locale = 'no' | 'en'

export function assetUrl(filename: string): string {
  const base = import.meta.env.BASE_URL || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}assets/${filename}`
}

export interface HighlightItem {
  id: string
  featured?: boolean
  span: 'wide' | 'medium' | 'half'
  accent: 'ice' | 'sand'
  category: Record<Locale, string>
  title: Record<Locale, string>
  organization: Record<Locale, string>
  period: Record<Locale, string>
  location: Record<Locale, string>
  metric: Record<Locale, string>
  metricLabel: Record<Locale, string>
  summary: Record<Locale, string>
  details: Record<Locale, string[]>
  tags: Record<Locale, string[]>
}

export interface KeyFactRow {
  label: Record<Locale, string>
  value: Record<Locale, string>
  subvalue?: Record<Locale, string>
}

export interface PortfolioContent {
  meta: {
    title: Record<Locale, string>
    description: Record<Locale, string>
  }
  nav: {
    brand: string
    highlights: Record<Locale, string>
    about: Record<Locale, string>
    contact: Record<Locale, string>
    cvLabel: Record<Locale, string>
  }
  hero: {
    firstName: string
    lastName: string
    eyebrowParts: Record<Locale, string[]>
    mission: Record<Locale, string>
    primaryCta: Record<Locale, string>
    secondaryCta: Record<Locale, string>
    scrollHint: Record<Locale, string>
    portraitAlt: Record<Locale, string>
  }
  highlightsSection: {
    eyebrow: Record<Locale, string>
    heading: Record<Locale, string>
    subtitle: Record<Locale, string>
    viewModes: {
      both: Record<Locale, string>
      bento: Record<Locale, string>
      timeline: Record<Locale, string>
    }
    variantLabels: {
      bentoEyebrow: Record<Locale, string>
      bentoNote: Record<Locale, string>
      timelineEyebrow: Record<Locale, string>
      timelineNote: Record<Locale, string>
    }
    readMore: Record<Locale, string>
    closeModal: Record<Locale, string>
    modalKeyTakeaways: Record<Locale, string>
  }
  highlights: HighlightItem[]
  about: {
    eyebrow: Record<Locale, string>
    heading: Record<Locale, string>
    bioTitle: Record<Locale, string>
    bioParagraphs: Record<Locale, string[]>
    photos: {
      mowi: {
        src: string
        alt: Record<Locale, string>
        eyebrow: Record<Locale, string>
        caption: Record<Locale, string>
      }
      volum: {
        src: string
        alt: Record<Locale, string>
        eyebrow: Record<Locale, string>
        caption: Record<Locale, string>
      }
    }
    factsTitle: Record<Locale, string>
    facts: KeyFactRow[]
    competenciesLabel: Record<Locale, string>
    competencies: Record<Locale, string[]>
    interestsLabel: Record<Locale, string>
    interests: Record<Locale, string[]>
  }
  contact: {
    eyebrow: Record<Locale, string>
    heading: Record<Locale, string>
    subtitle: Record<Locale, string>
    email: string
    copyEmail: Record<Locale, string>
    copiedEmail: Record<Locale, string>
    sendEmail: Record<Locale, string>
    downloadCv: Record<Locale, string>
    cvFilename: string
    linkedinUrl: string
    linkedinLabel: string
    /** Set to null if you ever want to hide GitHub from the Contact section */
    githubUrl: string | null
    githubLabel: string
    githubContext: Record<Locale, string>
    availabilityNote: Record<Locale, string>
  }
  footer: {
    name: string
    coordinates: string
    location: string
    backToTop: Record<Locale, string>
  }
}

export const portfolioContent: PortfolioContent = {
  meta: {
    title: {
      no: 'Andreas Kirkeng — Portefølje',
      en: 'Andreas Kirkeng — Portfolio',
    },
    description: {
      no: 'Portefølje for Andreas Skimmeland Kirkeng — siviløkonomstudent (International Business) ved UiA, leder i UiA Case Club og prisvinnende caseløser.',
      en: 'Portfolio of Andreas Skimmeland Kirkeng — MSc Business Administration (International Business) student at UiA, President of UiA Case Club, and case competition winner.',
    },
  },
  nav: {
    brand: 'A. KIRKENG',
    highlights: {
      no: 'Høydepunkter',
      en: 'Highlights',
    },
    about: {
      no: 'Om meg',
      en: 'About',
    },
    contact: {
      no: 'Kontakt',
      en: 'Contact',
    },
    cvLabel: {
      no: 'CV',
      en: 'CV',
    },
  },
  hero: {
    firstName: 'ANDREAS',
    lastName: 'KIRKENG',
    eyebrowParts: {
      no: ['KRISTIANSAND', 'SIVILØKONOM-STUDENT', 'LEDER, UIA CASE CLUB'],
      en: ['KRISTIANSAND', 'MSC BUSINESS STUDENT', 'HEAD OF UIA CASE CLUB'],
    },
    mission: {
      no: 'Kobler strategisk økonomi, ledelse og AI-drevet problemløsning til beslutninger som skaper målbar verdi.',
      en: 'Connecting strategic finance, leadership, and AI-assisted problem solving into decisions that create measurable impact.',
    },
    primaryCta: {
      no: 'Se høydepunkter',
      en: 'Explore highlights',
    },
    secondaryCta: {
      no: 'Last ned CV',
      en: 'Download CV',
    },
    scrollHint: {
      no: 'Scroll',
      en: 'Scroll',
    },
    portraitAlt: {
      no: 'Portrett av Andreas Skimmeland Kirkeng i mørkeblå dress fra Nordic Case Challenge i Reykjavik',
      en: 'Portrait of Andreas Skimmeland Kirkeng in a navy suit at the Nordic Case Challenge in Reykjavik',
    },
  },
  highlightsSection: {
    eyebrow: {
      no: 'UTVALGTE HØYDEPUNKTER',
      en: 'SELECTED HIGHLIGHTS',
    },
    heading: {
      no: 'Lederskap, konkurranser & faglig tyngde',
      en: 'Leadership, Competitions & Academic Focus',
    },
    subtitle: {
      no: 'Et kuratert utdrag fra CV-en — klikk på et punkt for å se rolle, kontekst og resultater.',
      en: 'A curated overview from my CV — select any highlight to inspect role, context, and outcomes.',
    },
    viewModes: {
      both: {
        no: 'Begge',
        en: 'Both',
      },
      bento: {
        no: 'Bento',
        en: 'Bento',
      },
      timeline: {
        no: 'Tidslinje',
        en: 'Timeline',
      },
    },
    variantLabels: {
      bentoEyebrow: {
        no: 'Variant A · Interaktiv Bento-oversikt',
        en: 'Variant A · Interactive Bento Grid',
      },
      bentoNote: {
        no: 'Rask skanning med nøkkeltall og klikkbare detaljkort',
        en: 'High-contrast metrics with expandable detail modal',
      },
      timelineEyebrow: {
        no: 'Variant B · Animert tidslinje',
        en: 'Variant B · Animated Vertical Timeline',
      },
      timelineNote: {
        no: 'Kronologisk utvikling som avsløres ved scroll',
        en: 'Chronological progression revealed on scroll',
      },
    },
    readMore: {
      no: 'Se detaljer',
      en: 'Inspect details',
    },
    closeModal: {
      no: 'Lukk',
      en: 'Close',
    },
    modalKeyTakeaways: {
      no: 'Nøkkelbidrag & resultater',
      en: 'Key responsibilities & outcomes',
    },
  },
  highlights: [
    {
      id: 'uia-case-club',
      featured: true,
      span: 'wide',
      accent: 'ice',
      category: {
        no: 'Ledelse & Organisasjon',
        en: 'Leadership & Strategy',
      },
      title: {
        no: 'Leder — UiA Case Club',
        en: 'Leader — UiA Case Club',
      },
      organization: {
        no: 'UiA Case Club · Handelshøyskolen UiA',
        en: 'UiA Case Club · UiA School of Business',
      },
      period: {
        no: 'Vår 2026 – Nå (Medlem fra Vår 2024)',
        en: 'Spring 2026 – Present (Member since 2024)',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand, Norway',
      },
      metric: {
        no: '200+',
        en: '200+',
      },
      metricLabel: {
        no: 'medlemmer etter vekst',
        en: 'members after growth',
      },
      summary: {
        no: 'Leder styret, strategi, budsjett og eksterne bedriftssamarbeid — og har bidratt til vekst til over 200 medlemmer.',
        en: 'Leading the board, strategy, budget, and corporate partnerships — scaling membership past 200 students.',
      },
      details: {
        no: [
          'Overordnet ansvar for styreledelse, rekruttering, budsjett, finansiering og langsiktig strategi i studentorganisasjonen.',
          'Koordinering og kommunikasjon med næringslivspartnere som EY, Nordea og Pareto Securities rundt casekvelder og rekrutteringsarenaer.',
          'Initiativtaker og deltaker i casetreninger samt nasjonale og internasjonale konkurranser: YourExtreme 2025, Pareto Securities 2026, Nordic Case Challenge 2026 og Salmon City 2026.',
        ],
        en: [
          'Executive responsibility for board leadership, recruitment, budgeting, financing, and organizational strategy.',
          'External coordination and partnerships with corporate actors including EY, Nordea, and Pareto Securities for case workshops and networking events.',
          'Organizing structured case training and competing across national and international arenas: YourExtreme 2025, Pareto Securities 2026, Nordic Case Challenge 2026, and Salmon City 2026.',
        ],
      },
      tags: {
        no: ['Styreledelse', 'Strategi & Budsjett', 'Næringslivskontakt', 'Casetrening'],
        en: ['Board Leadership', 'Strategy & Budget', 'Corporate Relations', 'Case Coaching'],
      },
    },
    {
      id: 'nordic-case-challenge',
      span: 'medium',
      accent: 'sand',
      category: {
        no: 'Internasjonal Casekonkurranse',
        en: 'International Case Competition',
      },
      title: {
        no: 'Nordic Case Challenge 2026',
        en: 'Nordic Case Challenge 2026',
      },
      organization: {
        no: 'Reykjavik University',
        en: 'Reykjavik University',
      },
      period: {
        no: 'Mars 2026',
        en: 'March 2026',
      },
      location: {
        no: 'Reykjavik, Island',
        en: 'Reykjavik, Iceland',
      },
      metric: {
        no: '1. plass',
        en: '1st Place',
      },
      metricLabel: {
        no: 'Division Winners',
        en: 'Division Winners',
      },
      summary: {
        no: 'Sikret divisjonsseier i tøff nordisk konkurranse under høyt tidspress ved Reykjavik University.',
        en: 'Secured Division Winners title under intense time pressure against top Nordic business school teams.',
      },
      details: {
        no: [
          'Tildelt «Certificate of Division Winners» ved Nordic Case Challenge 2026 på Island.',
          'Utarbeidet strukturert strategisk og finansiell analyse med klar anbefaling og gjennomarbeidet pitch på engelsk.',
          'Demonstrerte robusthet under press, tydelig historiefortelling og presis interessentforståelse.',
        ],
        en: [
          'Awarded Certificate of Division Winners at Nordic Case Challenge 2026 hosted by Reykjavik University.',
          'Delivered structured strategic and financial analysis paired with an executive-ready presentation under strict deadlines.',
          'Demonstrated composure under pressure, clear storytelling, and strong team alignment.',
        ],
      },
      tags: {
        no: ['Division Winners', 'Strategisk analyse', 'Executive Pitch'],
        en: ['Division Winners', 'Strategic Analysis', 'Executive Pitch'],
      },
    },
    {
      id: 'hackathons-presentations',
      span: 'medium',
      accent: 'ice',
      category: {
        no: 'Innovasjon & Formidling',
        en: 'Innovation & Pitching',
      },
      title: {
        no: 'Hackathon-seire & Presentasjon',
        en: 'Hackathon Wins & Pitch Awards',
      },
      organization: {
        no: 'EdChallenge · Project Presentation · Entrepreneurship Lab',
        en: 'EdChallenge · Project Presentation · Entrepreneurship Lab',
      },
      period: {
        no: 'Nov 2024 – Nov 2025',
        en: 'Nov 2024 – Nov 2025',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand, Norway',
      },
      metric: {
        no: '2× 1. plass',
        en: '2× 1st Place',
      },
      metricLabel: {
        no: '+ 2. plass Best Presentation',
        en: '+ 2nd Place Best Presentation',
      },
      summary: {
        no: 'Gjentatte pallplasseringer på tvers av hackathons og formidlingskonkurranser med fokus på ideutvikling og scenepresentasjon.',
        en: 'Consistent podium finishes across hackathons and presentation awards combining concept execution with clear communication.',
      },
      details: {
        no: [
          '1. plass i Hackathon EdChallenge 2025 (Oktober 2025).',
          '1. plass — Certificate of Achievement for Outstanding Performance in Project Presentation 2024 (November 2024).',
          '2. plass — Best Presentation Award, Entrepreneurship Lab Course (November 2025), samt deltakelse i EdTec Hackathon 2024.',
        ],
        en: [
          '1st Place in Hackathon EdChallenge 2025 (October 2025).',
          '1st Place — Certificate of Achievement for Outstanding Performance in Project Presentation 2024 (November 2024).',
          '2nd Place — Best Presentation Award, Entrepreneurship Lab Course (November 2025), plus EdTec Hackathon 2024.',
        ],
      },
      tags: {
        no: ['EdChallenge 1. plass', 'Formidling', 'Rask prototyping'],
        en: ['EdChallenge 1st Place', 'Storytelling', 'Rapid Prototyping'],
      },
    },
    {
      id: 'yourextreme-europe',
      span: 'wide',
      accent: 'sand',
      category: {
        no: 'Europeiske & Nasjonale Arenaer',
        en: 'European & National Arenas',
      },
      title: {
        no: 'YourExtreme & Internasjonale Innovasjonsløp',
        en: 'YourExtreme & European Innovation Labs',
      },
      organization: {
        no: 'YourExtreme · BondCamp Gdansk · CASSINI Hackathon',
        en: 'YourExtreme · BondCamp Gdansk · CASSINI Hackathon',
      },
      period: {
        no: 'Nov 2025 – Apr 2026',
        en: 'Nov 2025 – Apr 2026',
      },
      location: {
        no: 'Norge & Polen',
        en: 'Norway & Poland',
      },
      metric: {
        no: 'Topp 3',
        en: 'Top 3',
      },
      metricLabel: {
        no: 'YourExtreme 2025 + Gdansk & CASSINI',
        en: 'YourExtreme 2025 + Gdansk & CASSINI',
      },
      summary: {
        no: 'Topp 3-plassering i YourExtreme 2025 kombinert med internasjonale programmer innen sivil folkefinansiering i Gdansk og romteknologi.',
        en: 'Top 3 finish in YourExtreme 2025 alongside European innovation camps in Gdansk and space-tech hackathons.',
      },
      details: {
        no: [
          'YourExtreme 2025 (Topp 3, November 2025) — tverrfaglig case- og innovasjonskonkurranse.',
          'SU-CCES! BondCamp – Civil Crowdfunding i Gdansk (April 2026) med fokus på finansielle mekanismer for samfunnsprosjekter.',
          'CASSINI Hackathon Norway 2026 — «Solutions within Space for Water» (April 2026), anvendelse av satellittdata og kommersielle konsepter.',
        ],
        en: [
          'YourExtreme 2025 (Top 3, November 2025) — high-intensity interdisciplinary business and innovation challenge.',
          'SU-CCES! BondCamp – Civil Crowdfunding in Gdansk (April 2026) exploring civic financing structures.',
          'CASSINI Hackathon Norway 2026 — “Solutions within Space for Water” (April 2026), applying European space data to real-world problems.',
        ],
      },
      tags: {
        no: ['YourExtreme Topp 3', 'Gdansk BondCamp', 'CASSINI 2026'],
        en: ['YourExtreme Top 3', 'Gdansk BondCamp', 'CASSINI 2026'],
      },
    },
    {
      id: 'education-sivilokonom',
      span: 'half',
      accent: 'ice',
      category: {
        no: 'Utdanning & Teknologi',
        en: 'Education & AI',
      },
      title: {
        no: 'Siviløkonom (MSc) & AI-kompetanse',
        en: 'MSc Business (Siviløkonom) & AI',
      },
      organization: {
        no: 'Handelshøyskolen ved Universitetet i Agder',
        en: 'School of Business and Law, University of Agder',
      },
      period: {
        no: 'Aug 2023 – Jun 2028',
        en: 'Aug 2023 – Jun 2028',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand, Norway',
      },
      metric: {
        no: 'Karakter B',
        en: 'Grade B',
      },
      metricLabel: {
        no: 'Bacheloroppgave i verdsettelse',
        en: 'Bachelor thesis in valuation',
      },
      summary: {
        no: 'Master i økonomi og administrasjon (International Business), supplert med verdsettelsesbachelor, studenttillitsverv og AI-fag.',
        en: 'Master in Economics and Business Administration (International Business), backed by corporate valuation research and AI coursework.',
      },
      details: {
        no: [
          'Master i Økonomi og administrasjon (Siviløkonom), spesialisering International Business (Aug 2026 – Jun 2028, forventet fullført).',
          'Studenttillitsvalgt i Studieråd – International Business ved UiA (Høst 2026 – Nå).',
          'Bachelor i Økonomi og administrasjon (Aug 2023 – Jun 2026) med bacheloroppgaven «Valuation of Jenssen Mobility AS» (Karakter B) — strategisk analyse og finansiell verdsettelse.',
          'Tilleggskurs i teknologi: IKT-115 Introduksjon til kunstig intelligens-teknologi og IS-117 Introduction to Human-Centered Artificial Intelligence (Vår 2024).',
        ],
        en: [
          'MSc in Economics and Business Administration (Siviløkonom), International Business specialization (Aug 2026 – Jun 2028 expected).',
          'Student Representative on the International Business Study Board at UiA (Autumn 2026 – Present).',
          'BSc in Economics and Business Administration (Aug 2023 – Jun 2026) with Bachelor thesis “Valuation of Jenssen Mobility AS” (Grade B).',
          'Additional AI coursework: IKT-115 Introduction to Artificial Intelligence Technology and IS-117 Human-Centered Artificial Intelligence.',
        ],
      },
      tags: {
        no: ['International Business', 'Finansiell verdsettelse', 'IKT-115 & IS-117', 'Studieråd'],
        en: ['International Business', 'Financial Valuation', 'IKT-115 & IS-117', 'Study Board'],
      },
    },
    {
      id: 'governance-work-ethic',
      span: 'half',
      accent: 'sand',
      category: {
        no: 'Politikk, Verv & Arbeidsliv',
        en: 'Governance & Work Ethic',
      },
      title: {
        no: 'Styreverv, Økonomiansvar & Arbeidserfaring',
        en: 'Board Governance & Frontline Experience',
      },
      organization: {
        no: 'Høyres Studenter · Unge Høyre · Travel Retail · Hå Kommune',
        en: 'Student Politics · Travel Retail Norway · Hå Municipality',
      },
      period: {
        no: '2022 – Nå',
        en: '2022 – Present',
      },
      location: {
        no: 'Agder & Rogaland',
        en: 'Agder & Rogaland',
      },
      metric: {
        no: '4+ år',
        en: '4+ yrs',
      },
      metricLabel: {
        no: 'kontinuerlig arbeid & styrearbeid',
        en: 'continuous work & board tenure',
      },
      summary: {
        no: 'Kombinerer tidlig økonomiansvar i politiske styrer med jordnær arbeidserfaring fra service, logistikk og omsorg.',
        en: 'Combining early financial governance roles with hands-on work ethic across airport retail, logistics, and municipal care.',
      },
      details: {
        no: [
          'Styremedlem i Høyres Studenter Agder (Høst 2024 – Høst 2026).',
          '2. Nestleder og Økonomiansvarlig i Jæren Unge Høyre samt fylkesstyremedlem i Rogaland Unge Høyre (2022 – 2023).',
          'Støttekontakt i Hå Kommune (Feb 2022 – Nå) — langsiktig tillit og relasjonsarbeid.',
          'Sesongmedarbeider hos Travel Retail Norway (TaxFree, Stavanger Lufthavn, 2025–2026), samt tidligere roller ved Pizzabakeren Vågsbygd, Coop Mega Bryne, Bankers Pizza og Hå kylling.',
        ],
        en: [
          'Board Member at Høyres Studenter Agder (Autumn 2024 – Autumn 2026).',
          '2nd Deputy Chair & Treasurer in Jæren Unge Høyre and County Board Member in Rogaland Unge Høyre (2022 – 2023).',
          'Support Worker (Støttekontakt) for Hå Municipality (Feb 2022 – Present).',
          'Seasonal Retail Associate at Travel Retail Norway (TaxFree, Stavanger Airport, 2025–2026), alongside prior roles at Pizzabakeren, Coop Mega, and local industry.',
        ],
      },
      tags: {
        no: ['Økonomiansvar', 'Styreerfaring', 'Travel Retail', 'Støttekontakt'],
        en: ['Treasurer Experience', 'Board Governance', 'Travel Retail', 'Public Care'],
      },
    },
  ],
  about: {
    eyebrow: {
      no: 'OM MEG',
      en: 'ABOUT ME',
    },
    heading: {
      no: 'Fra Jæren til Kristiansand — drevet av struktur, nysgjerrighet og gjennomføring',
      en: 'From Jæren to Kristiansand — driven by structure, curiosity, and execution',
    },
    bioTitle: {
      no: 'Kort fortalt',
      en: 'Who I am',
    },
    bioParagraphs: {
      no: [
        'Jeg er oppvokst på Nærbø på Jæren og tar nå master i økonomi og administrasjon (Siviløkonom) med spesialisering i International Business ved Handelshøyskolen UiA i Kristiansand.',
        'Gjennom rollen som leder i UiA Case Club, tillitsverv i studierådet og deltakelse i casekonkurranser og hackathons i Norge og Europa trives jeg best der strategi, tallforståelse og tydelig formidling møtes.',
        'Ved siden av økonomifaget utforsker jeg aktivt kunstig intelligens, AI-assistert utvikling og digital design — kombinert med interesse for politikk, historie og grand strategy-spill som trener langsiktig tenkning.',
      ],
      en: [
        'Raised in Nærbø (Jæren) on Norway’s southwest coast, I am currently pursuing my Master’s in Economics and Business Administration (Siviløkonom), specializing in International Business at the University of Agder in Kristiansand.',
        'Through leading UiA Case Club, serving on the study board, and competing in national and European case competitions and hackathons, I thrive where financial reasoning, strategic clarity, and live pitching converge.',
        'Alongside business studies, I actively explore applied AI, AI-assisted web development, and digital design — fueled by a deep curiosity for history, politics, and grand strategy games.',
      ],
    },
    photos: {
      mowi: {
        src: assetUrl('mowi-presentation.jpg'),
        alt: {
          no: 'Andreas Kirkeng som presenterer under MOWI International Case Competition',
          en: 'Andreas Kirkeng presenting live during the MOWI International Case Competition',
        },
        eyebrow: {
          no: 'CASE-PRESENTASJON',
          en: 'LIVE CASE PITCH',
        },
        caption: {
          no: 'På scenen under MOWI International Case Competition',
          en: 'Presenting on stage at the MOWI International Case Competition',
        },
      },
      volum: {
        src: assetUrl('volum-conference.jpg'),
        alt: {
          no: 'Andreas Kirkeng på VOLUM-konferansen i Kristiansand',
          en: 'Andreas Kirkeng attending the VOLUM conference in Kristiansand',
        },
        eyebrow: {
          no: 'NETTVERK & KONFERANSE',
          en: 'CONFERENCE & NETWORK',
        },
        caption: {
          no: 'Fra VOLUM-konferansen i Kristiansand',
          en: 'At the VOLUM conference in Kristiansand',
        },
      },
    },
    factsTitle: {
      no: 'Nøkkelfakta & Profil',
      en: 'Key Facts & Profile',
    },
    facts: [
      {
        label: {
          no: 'Opprinnelse & Base',
          en: 'Origin & Base',
        },
        value: {
          no: 'Nærbø (Jæren) → Kristiansand',
          en: 'Nærbø (Jæren) → Kristiansand',
        },
      },
      {
        label: {
          no: 'Studier',
          en: 'Education',
        },
        value: {
          no: 'Siviløkonom — International Business, UiA',
          en: 'MSc International Business (Siviløkonom), UiA',
        },
        subvalue: {
          no: 'Master 2026–2028 · Bachelor fullført 2026',
          en: 'Master 2026–2028 · Bachelor completed 2026',
        },
      },
      {
        label: {
          no: 'Språk',
          en: 'Languages',
        },
        value: {
          no: 'Norsk (morsmål) · Engelsk (utmerket) · Tysk (grunnleggende)',
          en: 'Norwegian (Native) · English (Fluent) · German (Basic)',
        },
      },
      {
        label: {
          no: 'Roller akkurat nå',
          en: 'Current Roles',
        },
        value: {
          no: 'Leder i UiA Case Club · Studenttillitsvalgt Studieråd',
          en: 'Leader at UiA Case Club · Study Board Representative',
        },
      },
    ],
    competenciesLabel: {
      no: 'Kjernekompetanse & Verktøy',
      en: 'Core Competencies & Tools',
    },
    competencies: {
      no: [
        'Teamledelse',
        'Strukturert problemløsning',
        'Finansiell verdsettelse',
        'Caseløsning & Presentasjon',
        'Interessenthåndtering',
        'Microsoft 365 & Google Disk',
        'Kunstig intelligens',
        'AI-assistert utvikling',
      ],
      en: [
        'Team Leadership',
        'Structured Problem Solving',
        'Financial Valuation',
        'Case Solving & Pitching',
        'Stakeholder Management',
        'Microsoft 365 & Workspace',
        'Applied AI',
        'AI-Assisted Development',
      ],
    },
    interestsLabel: {
      no: 'Interesser',
      en: 'Interests',
    },
    interests: {
      no: [
        'Økonomi & Strategi',
        'Kunstig intelligens',
        'Historie & Politikk',
        'Samfunnsutforming',
        'Grand Strategy-spill',
        'Digital design',
        'Utforskning',
      ],
      en: [
        'Economics & Strategy',
        'Artificial Intelligence',
        'History & Politics',
        'Public Policy',
        'Grand Strategy Games',
        'Digital Design',
        'Exploration',
      ],
    },
  },
  contact: {
    eyebrow: {
      no: 'KONTAKT & CV',
      en: 'CONTACT & CV',
    },
    heading: {
      no: 'Klar for en prat om muligheter, prosjekter eller rekruttering?',
      en: 'Open for conversations on internships, graduate roles, and projects.',
    },
    subtitle: {
      no: 'Send en e-post, kopiér adressen med ett klikk eller last ned fullstendig CV i PDF-format.',
      en: 'Send an email directly, copy my address in one click, or download my complete CV as a PDF.',
    },
    email: 'andreas.kirkeng@outlook.com',
    copyEmail: {
      no: 'Kopiér e-post',
      en: 'Copy email',
    },
    copiedEmail: {
      no: 'Kopiert!',
      en: 'Copied!',
    },
    sendEmail: {
      no: 'Send e-post',
      en: 'Send email',
    },
    downloadCv: {
      no: 'Last ned CV (PDF)',
      en: 'Download CV (PDF)',
    },
    cvFilename: 'CV_Kirkeng.pdf',
    linkedinUrl: 'https://www.linkedin.com/in/akirkeng',
    linkedinLabel: 'LinkedIn',
    githubUrl: 'https://github.com/RealKirkeng',
    githubLabel: 'GitHub',
    githubContext: {
      no: 'Digital design & AI-prosjekter',
      en: 'Digital design & AI projects',
    },
    availabilityNote: {
      no: 'Kristiansand & Stavanger-regionen · Åpen for hele Norge og internasjonale muligheter',
      en: 'Based in Kristiansand · Open across Norway and international opportunities',
    },
  },
  footer: {
    name: 'Andreas Skimmeland Kirkeng',
    coordinates: '58°08′N 07°59′E',
    location: 'Kristiansand, Norge',
    backToTop: {
      no: 'Til toppen',
      en: 'Back to top',
    },
  },
}
