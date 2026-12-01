import type { ProjectsDict } from '@/i18n/types';

export const projects: ProjectsDict = {
  kicker: 'Selected work',
  title: 'Projects',
  labels: {
    live: 'live',
    code: 'code',
    demo: 'dashboard (sign in as visitor)',
    stack: 'Stack',
    expand: 'More about',
    close: 'Close',
    status: 'live ✓',
    caseStudy: { challenge: 'challenge', approach: 'what I did', decision: 'technical decision', outcome: 'outcome' },
    opensInNewTab: 'opens in a new tab',
  },
  items: {
    caramelo: {
      summary: 'Money management for small businesses.',
      description:
        "A small business's income, expenses and accounts in one place: balance over time with a 30-day forecast, recurring bills with due dates, savings envelopes for goals, clients who stopped buying, a read-only link for the accountant and AI receipt reading.",
      visualAlt: "Caramelo dashboard: cash balance with a forecast line, accounts and upcoming bills for a bakery",
      caseStudy: {
        challenge:
          'Rebuild FinanceFlow, my earlier project, which took 30 to 60 seconds to sign in: the API on Render went to sleep and the Atlas database paused.',
        approach:
          'Next.js with the API in its own route handlers (no separate server to wake up), Neon Postgres with Drizzle and a new visual identity. Due dates are computed from rules on the fly, with no scheduled job, and the balance forecast combines recurring bills and savings envelopes.',
        decision:
          "Neon's HTTP driver, built for serverless, with functions and database in the same region (São Paulo). In development, PGlite: the same Postgres in WASM, nothing to install. The accountant link stores only a hash of its token, and receipt reading uses Claude structured output, checked again on the server.",
        outcome: 'Sign-in went from 30 to 60 seconds down to about 0.15 s. Live on Vercel with automatic deploys on every push, and a demo account for a bakery.',
      },
    },
    bendita: {
      summary: 'A bakery shop with real orders.',
      description:
        'An online shop for a fictional bakery in Vila Madalena, São Paulo: a showcase with live daily stock, a build-your-own doughnut, a doughnut + coffee combo, party orders and order tracking. Every order reaches the counter dashboard in real time.',
      visualAlt: 'Bendita home page: “Sonho recheado na hora, do jeito que você pedir”, with photos of doughnuts, cake jars and cheese bread',
      caseStudy: {
        challenge:
          'Go beyond a landing page: a shop where the order really reaches the counter, never sells what has run out and never trusts a price sent by the browser.',
        approach:
          'Astro and TypeScript with no UI framework, Supabase (Postgres, Auth and Realtime) and a counter dashboard with live orders, party orders and stock. A visitor button opens the dashboard in read-only mode.',
        decision:
          'The rules live in the database: PL/pgSQL functions recalculate prices and discounts and reserve stock in a locked transaction, with RLS on every table, abuse limits and tracking links with random tokens. The shop talks to the database with plain fetch, and supabase-js only loads on the dashboard.',
        outcome:
          '86 unit and database tests (PGlite) and 29 end-to-end scenarios on desktop and mobile with Playwright, CI on GitHub Actions, tested security headers and deployment on Vercel.',
      },
    },
    'the-dive': {
      summary: 'Diving blog and dive-site guide in Angular 20.',
      description:
        'A diving blog with Markdown posts and a map of dive sites in Brazil, with month-by-month water temperature and favourites. The page gets darker as you scroll down, with a depth gauge on the side.',
      visualAlt: 'The Dive cover: a diver in blue water under the title "Prepare-se para os corais e além", with a depth gauge on the side',
      caseStudy: {
        challenge: 'Turn an Angular 17 landing page into a real blog, with content, SEO and a guide that is actually useful to divers.',
        approach:
          'Standalone, zoneless Angular 20 with signals and typed reactive forms. Markdown posts compiled at build time, 20 pages prerendered with Angular SSR and a Leaflet map loaded on demand.',
        decision:
          'Filters and favourites only read the URL and localStorage after the first render, so the static HTML and hydration match. Scrolling becomes depth: the page darkens and the depth gauge follows.',
        outcome: '48 Jest tests, about 100 KB of initial JS, JSON-LD and a sitemap, deployed on Vercel.',
      },
    },
  },
};
