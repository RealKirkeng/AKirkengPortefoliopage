export type Locale = 'no' | 'en'

export function assetUrl(filename: string): string {
  const base = import.meta.env.BASE_URL || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}assets/${filename}`
}

export interface NavSection {
  id: 'top' | 'highlights' | 'about' | 'contact'
  label: Record<Locale, string>
}

export interface HighlightItem {
  id: string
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
}

export interface PortfolioContent {
  meta: {
    title: Record<Locale, string>
    description: Record<Locale, string>
  }
  sections: NavSection[]
  hero: {
    firstName: string
    lastName: string
    locationLine: Record<Locale, string>
    mission: Record<Locale, string>
    primaryCta: Record<Locale, string>
    secondaryCta: Record<Locale, string>
    actTwoTitle: Record<Locale, string>
    actTwoMeta: Record<Locale, string>
    portraitAlt: Record<Locale, string>
  }
  highlightsSection: {
    heading: Record<Locale, string>
    hint: Record<Locale, string>
    modalKeyTakeaways: Record<Locale, string>
  }
  highlights: HighlightItem[]
  about: {
    heading: Record<Locale, string>
    subheading: Record<Locale, string>
    bioParagraphs: Record<Locale, string[]>
    photos: {
      mowi: {
        src: string
        alt: Record<Locale, string>
        caption: Record<Locale, string>
      }
      volum: {
        src: string
        alt: Record<Locale, string>
        caption: Record<Locale, string>
      }
    }
    facts: KeyFactRow[]
  }
  contact: {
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
    /** Set to null to hide GitHub */
    githubUrl: string | null
    githubLabel: string
  }
  footer: {
    name: string
  }
}

export const portfolioContent: PortfolioContent = {
  meta: {
    title: {
      no: 'Andreas Kirkeng | Portefølje',
      en: 'Andreas Kirkeng | Portfolio',
    },
    description: {
      no: 'Portefølje for Andreas Skimmeland Kirkeng, siviløkonomstudent (International Business) ved UiA og leder i UiA Case Club.',
      en: 'Portfolio of Andreas Skimmeland Kirkeng, MSc Business Administration (International Business) student at UiA and Head of UiA Case Club.',
    },
  },
  sections: [
    { id: 'top', label: { no: 'Start', en: 'Intro' } },
    { id: 'highlights', label: { no: 'Tidslinje', en: 'Timeline' } },
    { id: 'about', label: { no: 'Om meg', en: 'About' } },
    { id: 'contact', label: { no: 'Kontakt', en: 'Contact' } },
  ],
  hero: {
    firstName: 'ANDREAS',
    lastName: 'KIRKENG',
    locationLine: {
      no: 'Kristiansand · Handelshøyskolen UiA',
      en: 'Kristiansand · UiA School of Business',
    },
    mission: {
      no: 'Siviløkonomstudent og leder i UiA Case Club. Fokus på strategi, finans og AI.',
      en: 'MSc Business student and Head of UiA Case Club. Focused on strategy, finance, and AI.',
    },
    primaryCta: {
      no: 'Last ned CV',
      en: 'Download CV',
    },
    secondaryCta: {
      no: 'Tidslinje',
      en: 'Timeline',
    },
    actTwoTitle: {
      no: 'Fra analyse til beslutning.',
      en: 'From analysis to impact.',
    },
    actTwoMeta: {
      no: 'UiA Case Club (200+) · Division Winner i Reykjavik · MSc International Business',
      en: 'UiA Case Club (200+) · Division Winner in Reykjavik · MSc International Business',
    },
    portraitAlt: {
      no: 'Portrett av Andreas Skimmeland Kirkeng i mørkeblå dress fra Nordic Case Challenge i Reykjavik',
      en: 'Portrait of Andreas Skimmeland Kirkeng in a navy suit at the Nordic Case Challenge in Reykjavik',
    },
  },
  highlightsSection: {
    heading: {
      no: 'Utvalgte høydepunkter',
      en: 'Selected highlights',
    },
    hint: {
      no: 'Klikk på en milepæl for å utvide detaljer.',
      en: 'Click any milestone to expand details.',
    },
    modalKeyTakeaways: {
      no: 'Rolle & resultater',
      en: 'Role & outcomes',
    },
  },
  highlights: [
    {
      id: 'uia-case-club',
      category: {
        no: 'Ledelse',
        en: 'Leadership',
      },
      title: {
        no: 'Leder, UiA Case Club',
        en: 'Leader, UiA Case Club',
      },
      organization: {
        no: 'Handelshøyskolen UiA',
        en: 'UiA School of Business',
      },
      period: {
        no: '2026 - Nå',
        en: '2026 - Present',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand',
      },
      metric: {
        no: '200+ medlemmer',
        en: '200+ members',
      },
      metricLabel: {
        no: 'Medlemsvekst · Medlem fra 2024',
        en: 'Member growth · Member since 2024',
      },
      summary: {
        no: 'Leder styret, strategi, budsjett og samarbeid med EY, Nordea og Pareto.',
        en: 'Leading the board, strategy, budget, and partnerships with EY, Nordea, and Pareto.',
      },
      details: {
        no: [
          'Overordnet ansvar for styreledelse, rekruttering, budsjett, finansiering og strategi, med medlemsvekst til over 200 medlemmer.',
          'Koordinering og kommunikasjon med næringslivspartnere som EY, Nordea og Pareto Securities rundt casekvelder og casetreninger.',
          'Deltatt og representert klubben i YourExtreme 2025, Pareto Securities 2026, Nordic Case Challenge 2026 og Salmon City 2026.',
        ],
        en: [
          'Executive responsibility for board leadership, recruitment, budgeting, financing, and strategy, growing membership past 200 students.',
          'Corporate coordination and partner events with firms including EY, Nordea, and Pareto Securities.',
          'Competed across national and international arenas: YourExtreme 2025, Pareto Securities 2026, Nordic Case Challenge 2026, and Salmon City 2026.',
        ],
      },
      tags: {
        no: ['Styreledelse', 'Strategi & Budsjett', 'Næringsliv', 'Casetrening'],
        en: ['Board Leadership', 'Strategy & Budget', 'Corporate Partners', 'Case Coaching'],
      },
    },
    {
      id: 'nordic-case-challenge',
      category: {
        no: 'Konkurranse',
        en: 'Competition',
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
        no: 'Mar 2026',
        en: 'Mar 2026',
      },
      location: {
        no: 'Reykjavik, Island',
        en: 'Reykjavik, Iceland',
      },
      metric: {
        no: 'Division Winner',
        en: 'Division Winner',
      },
      metricLabel: {
        no: '1. plass i divisjonen',
        en: '1st place in division',
      },
      summary: {
        no: 'Divisjonsseier på Island under høyt tidspress ved Reykjavik University.',
        en: 'Division victory in Iceland under intense time pressure at Reykjavik University.',
      },
      details: {
        no: [
          'Tildelt «Certificate of Division Winners» ved Nordic Case Challenge 2026 på Reykjavik University.',
          'Utarbeidet strukturert strategisk og finansiell analyse med klar anbefaling og engelsk scenepitch.',
          'Leverte presis interessentforståelse og tydelig historiefortelling under strenge tidsfrister.',
        ],
        en: [
          'Awarded Certificate of Division Winners at Nordic Case Challenge 2026 hosted by Reykjavik University.',
          'Delivered structured strategic and financial analysis with a live executive pitch under tight deadlines.',
          'Demonstrated composure under pressure, clear storytelling, and cohesive team execution.',
        ],
      },
      tags: {
        no: ['1. plass', 'Strategisk analyse', 'Executive Pitch'],
        en: ['1st Place', 'Strategic Analysis', 'Executive Pitch'],
      },
    },
    {
      id: 'hackathons-presentations',
      category: {
        no: 'Innovasjon & Pitch',
        en: 'Innovation & Pitch',
      },
      title: {
        no: 'Hackathons & Presentasjon',
        en: 'Hackathons & Pitch Awards',
      },
      organization: {
        no: 'EdChallenge · Project Presentation · Entrepreneurship Lab',
        en: 'EdChallenge · Project Presentation · Entrepreneurship Lab',
      },
      period: {
        no: '2024 - 2025',
        en: '2024 - 2025',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand',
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
        no: 'Førsteplass i EdChallenge 2025 og Project Presentation 2024.',
        en: 'First place in Hackathon EdChallenge 2025 and Project Presentation 2024.',
      },
      details: {
        no: [
          '1. plass i Hackathon EdChallenge 2025 (oktober 2025).',
          '1. plass: Certificate of Achievement for Outstanding Performance in Project Presentation 2024 (november 2024).',
          '2. plass: Best Presentation Award, Entrepreneurship Lab Course (november 2025), samt EdTec Hackathon 2024.',
        ],
        en: [
          '1st Place in Hackathon EdChallenge 2025 (October 2025).',
          '1st Place: Certificate of Achievement for Outstanding Performance in Project Presentation 2024 (November 2024).',
          '2nd Place: Best Presentation Award, Entrepreneurship Lab Course (November 2025), plus EdTec Hackathon 2024.',
        ],
      },
      tags: {
        no: ['EdChallenge', 'Formidling', 'Prototyping'],
        en: ['EdChallenge', 'Storytelling', 'Prototyping'],
      },
    },
    {
      id: 'yourextreme-europe',
      category: {
        no: 'Innovasjonsarenaer',
        en: 'Innovation Labs',
      },
      title: {
        no: 'YourExtreme & Europeiske Arenaer',
        en: 'YourExtreme & European Labs',
      },
      organization: {
        no: 'YourExtreme · BondCamp Gdansk · CASSINI',
        en: 'YourExtreme · BondCamp Gdansk · CASSINI',
      },
      period: {
        no: '2025 - 2026',
        en: '2025 - 2026',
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
        no: 'Pallplass i YourExtreme 2025, pluss BondCamp Gdansk og CASSINI Hackathon.',
        en: 'Top 3 finish in YourExtreme 2025, alongside BondCamp Gdansk and CASSINI Hackathon.',
      },
      details: {
        no: [
          'YourExtreme 2025 (Topp 3, november 2025): tverrfaglig case- og innovasjonskonkurranse.',
          'SU-CCES! BondCamp: Civil Crowdfunding i Gdansk (april 2026) med fokus på finansielle mekanismer for samfunnsprosjekter.',
          'CASSINI Hackathon Norway 2026: «Solutions within Space for Water» (april 2026).',
        ],
        en: [
          'YourExtreme 2025 (Top 3, November 2025): high-intensity interdisciplinary business challenge.',
          'SU-CCES! BondCamp: Civil Crowdfunding in Gdansk (April 2026) exploring civic financing structures.',
          'CASSINI Hackathon Norway 2026: "Solutions within Space for Water" (April 2026).',
        ],
      },
      tags: {
        no: ['YourExtreme', 'Gdansk BondCamp', 'CASSINI 2026'],
        en: ['YourExtreme', 'Gdansk BondCamp', 'CASSINI 2026'],
      },
    },
    {
      id: 'education-sivilokonom',
      category: {
        no: 'Utdanning',
        en: 'Education',
      },
      title: {
        no: 'Siviløkonom & AI-fag',
        en: 'MSc Business & AI',
      },
      organization: {
        no: 'Handelshøyskolen UiA',
        en: 'UiA School of Business',
      },
      period: {
        no: '2023 - 2028',
        en: '2023 - 2028',
      },
      location: {
        no: 'Kristiansand',
        en: 'Kristiansand',
      },
      metric: {
        no: 'Karakter B',
        en: 'Grade B',
      },
      metricLabel: {
        no: 'Verdsettelse · International Business',
        en: 'Valuation · International Business',
      },
      summary: {
        no: 'Master i International Business ved UiA, verdsettelsesbachelor og IKT-115 / IS-117.',
        en: 'MSc in International Business at UiA, valuation thesis, and AI courses IKT-115 / IS-117.',
      },
      details: {
        no: [
          'Master i Økonomi og administrasjon (Siviløkonom), spesialisering International Business (aug 2026 - jun 2028, forventet fullført).',
          'Studenttillitsvalgt i Studieråd for International Business ved UiA (høst 2026 - nå).',
          'Bachelor i Økonomi og administrasjon (2023 - 2026) med bacheloroppgaven «Valuation of Jenssen Mobility AS» (Karakter B).',
          'Ekstra AI-fag: IKT-115 Introduksjon til kunstig intelligens-teknologi og IS-117 Human-Centered Artificial Intelligence.',
        ],
        en: [
          'MSc in Economics and Business Administration (Siviløkonom), International Business specialization (2026 - 2028 expected).',
          'Student Representative on the International Business Study Board at UiA (Autumn 2026 - Present).',
          'BSc in Economics and Business Administration (2023 - 2026) with Bachelor thesis "Valuation of Jenssen Mobility AS" (Grade B).',
          'Additional AI coursework: IKT-115 Artificial Intelligence Technology and IS-117 Human-Centered Artificial Intelligence.',
        ],
      },
      tags: {
        no: ['International Business', 'Verdsettelse', 'IKT-115 & IS-117', 'Studieråd'],
        en: ['International Business', 'Valuation', 'IKT-115 & IS-117', 'Study Board'],
      },
    },
    {
      id: 'governance-work-ethic',
      category: {
        no: 'Verv & Arbeid',
        en: 'Governance & Work',
      },
      title: {
        no: 'Styreverv & Arbeidsliv',
        en: 'Board Governance & Work',
      },
      organization: {
        no: 'Høyres Studenter · Travel Retail · Hå Kommune',
        en: 'Student Politics · Travel Retail · Hå Municipality',
      },
      period: {
        no: '2022 - Nå',
        en: '2022 - Present',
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
        no: 'Kontinuerlig arbeid & styrearbeid',
        en: 'Continuous work & governance',
      },
      summary: {
        no: 'Økonomiansvar og styreverv kombinert med jobb ved Stavanger Lufthavn og Hå kommune.',
        en: 'Treasurer and board governance paired with roles at Stavanger Airport and Hå Municipality.',
      },
      details: {
        no: [
          'Styremedlem i Høyres Studenter Agder (2024 - 2026).',
          '2. Nestleder og Økonomiansvarlig i Jæren Unge Høyre samt fylkesstyremedlem i Rogaland Unge Høyre (2022 - 2023).',
          'Støttekontakt i Hå Kommune (feb 2022 - nå).',
          'Sesongmedarbeider ved Travel Retail Norway (TaxFree, Stavanger Lufthavn, 2025 - 2026), samt roller hos Pizzabakeren og Coop Mega.',
        ],
        en: [
          'Board Member at Høyres Studenter Agder (2024 - 2026).',
          '2nd Deputy Chair & Treasurer at Jæren Unge Høyre and County Board Member in Rogaland Unge Høyre (2022 - 2023).',
          'Support Worker (Støttekontakt) for Hå Municipality (Feb 2022 - Present).',
          'Seasonal Associate at Travel Retail Norway (TaxFree, Stavanger Airport, 2025 - 2026), plus prior retail and hospitality work.',
        ],
      },
      tags: {
        no: ['Økonomiansvar', 'Styreerfaring', 'Travel Retail', 'Støttekontakt'],
        en: ['Treasurer', 'Board Work', 'Travel Retail', 'Public Care'],
      },
    },
  ],
  about: {
    heading: {
      no: 'Om meg',
      en: 'About',
    },
    subheading: {
      no: 'Fra Jæren til Kristiansand',
      en: 'From Jæren to Kristiansand',
    },
    bioParagraphs: {
      no: [
        'Oppvokst på Nærbø på Jæren, nå masterstudent i økonomi og administrasjon (International Business) ved Handelshøyskolen UiA i Kristiansand.',
        'Jeg trives best i krysningspunktet mellom strategisk finans, tydelig formidling og anvendt AI, og bruker fritiden på politikk, historie, digital design og grand strategy.',
      ],
      en: [
        'Raised in Nærbø (Jæren), now pursuing an MSc in Economics and Business Administration (International Business) at the University of Agder in Kristiansand.',
        'I do my best work where strategic finance, clear communication, and applied AI meet, alongside interests in politics, history, digital design, and grand strategy.',
      ],
    },
    photos: {
      mowi: {
        src: assetUrl('mowi-presentation.jpg'),
        alt: {
          no: 'Andreas Kirkeng som presenterer under MOWI International Case Competition',
          en: 'Andreas Kirkeng presenting live during the MOWI International Case Competition',
        },
        caption: {
          no: 'MOWI International Case Competition',
          en: 'MOWI International Case Competition',
        },
      },
      volum: {
        src: assetUrl('volum-conference.jpg'),
        alt: {
          no: 'Andreas Kirkeng på VOLUM-konferansen i Kristiansand',
          en: 'Andreas Kirkeng attending the VOLUM conference in Kristiansand',
        },
        caption: {
          no: 'VOLUM-konferansen, Kristiansand',
          en: 'VOLUM Conference, Kristiansand',
        },
      },
    },
    facts: [
      {
        label: { no: 'Fra', en: 'Origin' },
        value: {
          no: 'Nærbø, Rogaland → Kristiansand',
          en: 'Nærbø, Rogaland → Kristiansand',
        },
      },
      {
        label: { no: 'Studier', en: 'Studies' },
        value: {
          no: 'Siviløkonom (International Business), UiA (2023-2028)',
          en: 'MSc International Business (Siviløkonom), UiA (2023-2028)',
        },
      },
      {
        label: { no: 'Roller', en: 'Roles' },
        value: {
          no: 'Leder, UiA Case Club · Studenttillitsvalgt, Studieråd',
          en: 'Head of UiA Case Club · Study Board Representative',
        },
      },
      {
        label: { no: 'Språk', en: 'Languages' },
        value: {
          no: 'Norsk (morsmål) · Engelsk (utmerket) · Tysk (grunnleggende)',
          en: 'Norwegian (native) · English (fluent) · German (basic)',
        },
      },
      {
        label: { no: 'Fokus', en: 'Focus' },
        value: {
          no: 'Verdsettelse, strategi, caseløsning, anvendt AI',
          en: 'Valuation, strategy, case solving, applied AI',
        },
      },
      {
        label: { no: 'Interesser', en: 'Interests' },
        value: {
          no: 'Økonomi, historie, politikk, digital design, grand strategy',
          en: 'Economics, history, politics, digital design, grand strategy',
        },
      },
    ],
  },
  contact: {
    heading: {
      no: 'Ta gjerne kontakt',
      en: 'Get in touch',
    },
    subtitle: {
      no: 'Åpen for samtaler om internship, graduate-stillinger og prosjekter.',
      en: 'Open for conversations on internships, graduate roles, and projects.',
    },
    email: 'andreas.kirkeng@outlook.com',
    copyEmail: {
      no: 'Kopiér e-post',
      en: 'Copy email',
    },
    copiedEmail: {
      no: 'Kopiert',
      en: 'Copied',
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
  },
  footer: {
    name: 'Andreas Skimmeland Kirkeng',
  },
}
