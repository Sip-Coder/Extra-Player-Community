// Story coordinates are local to each miniature. A shot references a story
// index, so guided playback and free exploration always use the same anchor.
// Each scenario lists one shot per story pin so Play visits every stop in order.
export const stages = [
  {
    name: 'Family',
    icon: 'coffee',
    scale: '1–9 people',
    place: 'Las Vegas Coffee Shop',
    description: 'Four founders, one table. A small crew learns AI by building their first project together.',
    members: 8,
    projects: 1,
    guests: 0,
    funding: 'Founder-funded pilot · session passes under consideration',
    stories: [
      [
        'The founding table',
        [0.18, 1.47, 1.24],
        'Ruben, Alex, Carter and Jonathan pull up chairs with the first builders. They still need to agree on roles, a first venue and a project small enough to demo tonight.',
      ],
      [
        'First project',
        [-3.26, 1.22, 1.04],
        'At the side table, two builders sketch a café FAQ helper. They pick three questions, draft answers with an AI agent and plan a two-minute demo.',
      ],
      [
        'Jack In',
        [3.91, 1.55, 1.65],
        'ExtraPlayer.ai is only the intro app. Newcomers can discover sessions, see projects and choose a first task. Extra Player Community is a separate, standalone project.',
      ],
    ],
    scenarios: [
      [
        'First coffee shop sprint',
        'Ship a café FAQ prototype',
        [
          [
            0,
            'Pick',
            'Ruben asks the table for a problem they can solve before the coffee gets cold. Alex suggests answering the café’s most frequent questions.',
          ],
          [
            1,
            'Build',
            'Carter and a new builder test three questions against a sample menu. When the answer isn’t on the menu, the helper should say so.',
          ],
          [
            2,
            'Show & share',
            'Jonathan tries an unlisted drink in the live demo. Newcomers Jack In to watch, and the team saves the test notes in the Library and the reusable prompt in the Arsenal.',
          ],
        ],
      ],
      [
        'A newcomer’s first build',
        'Give every newcomer a demo role',
        [
          [
            2,
            'Jack In',
            'A first-time builder finds tonight’s project on ExtraPlayer.ai and chooses a testing task. The founders make a warm introduction.',
          ],
          [
            0,
            'Pair up',
            'The newcomer pairs with Alex to turn rough session notes into a recap. They remove personal details before asking an AI agent for a draft.',
          ],
          [
            1,
            'Repeat',
            'The pair check the recap against the notes, then share a starter template in the Arsenal for next time.',
          ],
        ],
      ],
    ],
  },
  {
    name: 'Tribe',
    icon: 'users-round',
    scale: '10s of people',
    place: 'Las Vegas Coworking Space',
    description:
      'Two-hour build nights bring local sponsors, guest lecturers and new project teams into the room.',
    members: 36,
    projects: 4,
    guests: 1,
    funding: 'Session passes · venue partner · local session sponsor',
    stories: [
      [
        'Guest demo',
        [0.89, 1.95, -2.85],
        'After 15 minutes of introductions, a practitioner gives a 25-minute live demo. They stay to help builders debug their own versions.',
      ],
      [
        'Project tables',
        [-2.515, 1.45, 0.345],
        'Teams pick projects at minute 40, build for 55 minutes and give two- to three-minute demos. The last five minutes are for recaps and thank-yous.',
      ],
      [
        'Local partners',
        [4.18, 1.45, 2.97],
        'A venue partner might host; a session sponsor might fund supplies and give a short introduction. Tiers and pricing are drafts. Outreach needs founder agreement.',
      ],
    ],
    scenarios: [
      [
        'A sponsored build night',
        'Demo four working prototypes',
        [
          [
            2,
            'Welcome',
            'Imagine a neighborhood printer covering tonight’s materials. A founder thanks the shop, then introduces a challenge: turn a rough idea into a print brief.',
          ],
          [
            0,
            'Live lesson',
            'A visiting designer turns a sample order into a structured brief. A missing deadline prompts a follow-up question instead of a guess.',
          ],
          [
            1,
            'Team demos',
            'Four tables test different orders and show their results. The host prepares a sponsor recap with attendance and projects, and only approved photos.',
          ],
        ],
      ],
      [
        'Guest lecturer lab',
        'Teach one repeatable workflow',
        [
          [
            0,
            'Watch',
            'A local educator demonstrates how to generate practice questions from a short reading, checking every answer against the source.',
          ],
          [
            1,
            'Try it',
            'For 55 minutes teams build their own practice sets. The guest moves between tables to help flag ambiguous questions.',
          ],
          [
            2,
            'Share',
            'Teams demo their strongest questions. The host thanks the venue partner, and with permission the guest’s examples join the session recap in the Library.',
          ],
        ],
      ],
    ],
  },
  {
    name: 'Village',
    icon: 'building-2',
    scale: '100s of people',
    place: 'Las Vegas Community Hub',
    description: 'A dedicated campus connects hands-on workshops, shared resources and paid client work.',
    members: 240,
    projects: 18,
    guests: 6,
    funding: 'Memberships · paid workshops · local business pilots',
    stories: [
      [
        'the Library',
        [-3.69, 1.86, -2.865],
        'Shared guides, project write-ups and guest notes let the next cohort start with what worked. Guest slides are shared only with permission.',
      ],
      [
        'the Arsenal',
        [3.593, 1.86, -2.865],
        'Each reusable prompt, tool or workflow comes with a short description, a use case and a safe example.',
      ],
      [
        'Client studio',
        [-3.593, 1.34, 2.34],
        'Small teams scope paid AI pilots with local businesses. A clear deliverable and a short demo keep each engagement useful and measurable.',
      ],
      [
        'Workshop room',
        [3.593, 1.34, 2.34],
        'Practitioners from business, education and design run regular paid workshops. Members leave with a small project they can use the next day.',
      ],
    ],
    scenarios: [
      [
        'A paid client pilot',
        'Hand off a tested intake assistant',
        [
          [
            2,
            'Scope',
            'A repair shop wants fewer incomplete quote requests. Builders agree to prototype a checklist using fictional jobs and a human review step.',
          ],
          [
            1,
            'Reuse',
            'A team adapts a form-checking workflow from the Arsenal. The repair shop’s sample cases reveal that the assistant needs to ask about urgency.',
          ],
          [
            0,
            'Handoff',
            'After the client demo, builders document the lesson without client data. The next team can reproduce the test using the Library guide.',
          ],
          [
            3,
            'Practice',
            'A short workshop lets members run the same intake checklist on fictional jobs, so the next client pilot starts from a tested routine.',
          ],
        ],
      ],
      [
        'Guest workshop series',
        'Publish a beginner-friendly toolkit',
        [
          [
            3,
            'Teach',
            'A guest analyst opens a paid workshop with a live walkthrough of a weekly sales summary using sample receipts.',
          ],
          [
            0,
            'Check',
            'New members follow a guide from the Library to check the totals by hand. They catch a duplicated receipt.',
          ],
          [
            1,
            'Publish',
            'The class adds a duplicate check and saves the workflow with sample inputs and expected results in the Arsenal.',
          ],
          [
            2,
            'Apply',
            'A client team adapts the sales-summary toolkit for a local shop, using sample receipts and a human review step before anything is shared.',
          ],
        ],
      ],
    ],
  },
  {
    name: 'City',
    icon: 'building',
    scale: '1,000s of people',
    place: 'Multi-City Network',
    description: 'Las Vegas connects neighboring chapters for shared projects and synchronized demo nights.',
    members: 1800,
    projects: 96,
    guests: 24,
    funding: 'Chapter memberships · regional sponsors · client projects',
    stories: [
      [
        'Las Vegas flagship',
        [0, 2, 0],
        'The flagship hosts the shared demo feed. Local teams take turns presenting, with a short handoff between chapters.',
      ],
      [
        'Los Angeles',
        [-5, 1.6, 2.4],
        'A design team pairs with Las Vegas developers. Each chapter takes a different part of the same build and shares a single demo plan.',
      ],
      [
        'Phoenix',
        [5, 1.6, 2.4],
        'A regional sponsor could provide venues and workshop supplies across chapters. The hosts report attendance and actual demos, not promised outcomes.',
      ],
      [
        'Reno',
        [-4.6, 1.6, -3.85],
        'Guest mentors host remote office hours. They leave the other chapters a short troubleshooting guide after the session.',
      ],
      [
        'Salt Lake City',
        [4.6, 1.6, -3.85],
        'Local reviewers test another chapter’s work from its documentation alone, then share the missing steps.',
      ],
    ],
    scenarios: [
      [
        'Multi-city demo day',
        'Run a synchronized five-city showcase',
        [
          [
            0,
            'Go live',
            'Las Vegas opens a shared demo feed. Each city gets three minutes to show a working tool and one lesson from testing.',
          ],
          [
            1,
            'Hand off',
            'Los Angeles demonstrates a bilingual event guide built with the flagship team, then hands the feed to Reno.',
          ],
          [
            3,
            'Coach',
            'Reno mentors join the shared feed with a short troubleshooting tip the other chapters can reuse after the demo.',
          ],
          [
            4,
            'Review',
            'Salt Lake City reviewers follow another chapter’s documentation live and flag any missing step before the showcase closes.',
          ],
          [
            2,
            'Wrap up',
            'Phoenix closes with live audience questions. Hosts assemble an opt-in showcase and a factual report for the regional sponsor.',
          ],
        ],
      ],
      [
        'Cross-chapter build relay',
        'Reproduce a project in another city',
        [
          [
            3,
            'Coach',
            'A Reno lecturer helps a mixed-city team build a workshop planner and records a short troubleshooting guide.',
          ],
          [
            4,
            'Test',
            'Salt Lake City follows the guide from scratch. A missing time zone shifts the demo by an hour, so the team adds a check.',
          ],
          [
            1,
            'Design',
            'Los Angeles pairs with the relay team to document the planner screens, so another chapter can follow the same demo plan.',
          ],
          [
            2,
            'Host',
            'Phoenix hosts confirm venue notes and workshop supplies for the next synchronized night, reporting only what actually ran.',
          ],
          [
            0,
            'Repeat',
            'Las Vegas runs the corrected planner for the next demo night and publishes the workflow for every chapter.',
          ],
        ],
      ],
    ],
  },
  {
    name: 'Nation',
    icon: 'globe',
    scale: '10,000s+ people',
    place: 'Nationwide Ecosystem',
    description:
      'A national community shares tools, hosts flagship summits and helps people find a local chapter.',
    members: 16500,
    projects: 740,
    guests: 135,
    funding: 'National partners · paid cohorts · education grants under study',
    stories: [
      [
        'Flagship summit',
        [0, 2.85, 0],
        'Chapter teams meet for hands-on labs, short talks and a national showcase. The program still ends with real projects on stage.',
      ],
      [
        'Las Vegas',
        [-5, 2, 2.7],
        'The original chapter hosts returning mentors and shares the two-hour build night format with new organizers.',
      ],
      [
        'National partners',
        [4.9, 2, 2.7],
        'National sponsors could support travel and venues. Separate education grants are a research track, not guaranteed revenue.',
      ],
      [
        'Shared Library',
        [-4.7, 2, -3.9],
        'Chapters contribute locally tested guides to the Library. Each recap credits the builders and explains what to try differently.',
      ],
      [
        'Shared Arsenal',
        [4.7, 2, -3.9],
        'Maintainers curate the Arsenal across chapters, testing tools on sample projects and keeping examples current.',
      ],
      [
        'Local onboarding',
        [0, 2, 5],
        'ExtraPlayer.ai introduces newcomers to nearby chapters, current projects and upcoming sessions. The independent community runs the actual programs.',
      ],
    ],
    scenarios: [
      [
        'National summit & sponsor showcase',
        'Connect summit demos to local builds',
        [
          [
            0,
            'Keynote demo',
            'A guest educator opens the summit with an accessible tutoring aid. Chapter teams try it in small groups before the showcase.',
          ],
          [
            1,
            'Chapter lab',
            'Las Vegas mentors run a small-group lab so returning builders can try the tutoring aid before the national showcase.',
          ],
          [
            2,
            'Showcase',
            'A national partner hosts a hands-on exhibit. Builders demonstrate their own adaptations and explain where the tool still needs human help.',
          ],
          [
            3,
            'Library notes',
            'Chapter teams add guest-approved recaps to the Library, crediting the builders and noting what to try differently.',
          ],
          [
            4,
            'Arsenal share',
            'Maintainers pair the summit demo with a tested starter workflow in the Arsenal, using sample inputs only.',
          ],
          [
            5,
            'Jack In',
            'Visitors use ExtraPlayer.ai to find a local follow-up night. Each leaves with a nearby chapter and a specific project to join.',
          ],
        ],
      ],
      [
        'A chapter starter kit',
        'Launch a repeatable first session',
        [
          [
            1,
            'Plan',
            'Las Vegas mentors walk a new chapter through their first two-hour agenda, including time for intros, team demos and thanks.',
          ],
          [
            3,
            'Learn',
            'A first-time host finds a guest-approved beginner lesson in the Library and adapts it for local business owners.',
          ],
          [
            4,
            'Build',
            'Maintainers pair the lesson with a tested starter workflow from the Arsenal. The new chapter runs it and shares its improvements.',
          ],
          [
            0,
            'Showcase',
            'New hosts watch a short summit demo so they can see how a local session still ends with real projects on stage.',
          ],
          [
            2,
            'Partners',
            'A draft national partner conversation covers travel and venues. Education grants stay a research track, not guaranteed revenue.',
          ],
          [
            5,
            'Jack In',
            'Visitors use ExtraPlayer.ai to find the new chapter’s first session, then Jack In to a specific project. Extra Player Community runs the program itself.',
          ],
        ],
      ],
    ],
  },
]
