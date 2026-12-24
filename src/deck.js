// Founders' pitch deck copy. Every figure and URL comes from
// research/las-vegas-market-and-meetup.md, presentation/README.md, PLAN.md,
// sponsorship/sponsor-tiers.md, speakers/guest-lecturer-brief.md, or
// events/vegas-meetup-checklist.md. Snapshot date: Dec 24, 2026.

const meetup = (path, label) =>
  `<a href="https://www.meetup.com/${path}" target="_blank" rel="noopener noreferrer">${label}</a>`
const href = (url, label) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`

export const meetupGroups = [
  {
    name: 'Las Vegas AI Meetup',
    url: 'https://www.meetup.com/las-vegas-ai-meetup/',
    members: '494',
    format: 'Talk or demo, then discussion',
    signal: '3–10 RSVPs per 2026 event',
    price: 'Free',
  },
  {
    name: 'Vibecode Vegas',
    url: 'https://www.meetup.com/vibecode-vegas/',
    members: '138',
    format: 'Casual coffee-chat coworking',
    signal: 'Last listed event Aug 27, 2026',
    price: 'Free',
  },
  {
    name: 'Las Vegas AI Builders',
    url: 'https://www.meetup.com/meetup-group-ogqhkeev/',
    members: '30 on Meetup',
    format: 'Builder networking; TensorWave GPU night',
    signal: 'Dec 16 Luma: 83 “Went”',
    price: 'Free',
  },
  {
    name: 'Sin City Tech',
    url: 'https://www.meetup.com/sin-city-tech/',
    members: '36',
    format: 'Hands-on AI app workshop',
    signal: 'Kickoff Dec 19, 2026 · 12 RSVPs',
    price: 'Free',
  },
  {
    name: 'Vegas AI Lab for Small Business',
    url: 'https://www.meetup.com/vegas-ai-lab-for-small-business/',
    members: '57',
    format: 'Host demo of one business problem',
    signal: 'Capped at 20 seats',
    price: 'Free',
  },
  {
    name: 'Las Vegas Startups',
    url: 'https://www.meetup.com/vegasstartups/',
    members: '3,158',
    format: 'Founder talks and networking',
    signal: 'Jul–Dec 2026: 46–69 RSVPs',
    price: 'Free',
  },
  {
    name: 'Tech Alley',
    url: 'https://www.meetup.com/tech-alley/',
    members: '4,501',
    format: 'Full-day umbrella of smaller meetups',
    signal: 'Dec 19: 81 RSVPs',
    price: 'Free',
  },
  {
    name: 'Las Vegas Developers',
    url: 'https://www.meetup.com/las-vegas-developers/',
    members: '3,847',
    format: 'Member technical talks',
    signal: '2–12 RSVPs on recent events',
    price: 'Free',
  },
  {
    name: 'Las Vegas AI Founders & Entrepreneurs Network',
    url: 'https://www.meetup.com/las-vegas-ai-founders-entrepreneurs-network/',
    members: '88',
    format: 'Online-only hands-on demos',
    signal: '3–64 RSVPs Nov–Dec 2026',
    price: 'Free',
  },
  {
    name: 'Automation & AI Meetup for AI-trepreneurs',
    url: 'https://www.meetup.com/automation-aimeetupforai-trepreneurs/',
    members: '1,086',
    format: 'Recent calendar is mostly real-estate meetings',
    signal: 'Not AI build sessions',
    price: 'Free',
  },
  {
    name: 'Las Vegas AI Creatives',
    url: 'https://www.meetup.com/las-vegas-ai-creatives/',
    members: '18',
    format: 'Describes hands-on creative events',
    signal: 'No events listed on Meetup',
    price: 'Free',
  },
]

const meetupTable = () => `
  <p class="cite">Las Vegas AI &amp; tech groups on Meetup.com · snapshot Dec 24, 2026. Member counts are Meetup’s listed totals. RSVP means Meetup’s “going” count, not attendance. No group has been contacted.</p>
  <div class="table-wrap desktop-table" tabindex="0" role="region" aria-label="Las Vegas Meetup.com comparison">
    <table id="meetup-table">
      <thead>
        <tr><th>Group</th><th>Members</th><th>Typical format</th><th>Recent signal</th><th>Price</th></tr>
      </thead>
      <tbody>
        ${meetupGroups
          .map(
            (g) => `<tr>
              <td>${href(g.url, g.name)}</td>
              <td>${g.members}</td>
              <td>${g.format}</td>
              <td>${g.signal}</td>
              <td>${g.price}</td>
            </tr>`,
          )
          .join('')}
      </tbody>
    </table>
  </div>
  <div class="research-cards" id="meetup-cards">
    ${meetupGroups
      .map(
        (g) => `<article>
          <a href="${g.url}" target="_blank" rel="noopener noreferrer">${g.name}</a>
          <p>${g.members} members · ${g.price}</p>
          <p>${g.format}</p>
          <p>${g.signal}</p>
        </article>`,
      )
      .join('')}
  </div>
  <p class="cite">Outside Meetup: ${href('https://luma.com/softr-loa4', 'Softr Vegas: Build Night')} (Luma, Aug 21, 2026, 12 “Went”, free) was a vendor-run demo plus networking.</p>`

const venues = [
  [
    href('https://thelibrarydistrict.org/rental-facilities/', 'Library District'),
    '$30/hr conference rooms; $40/hr Performing Arts Centers',
    'Evenings may be limited. Renters must add a Library District disclaimer.',
  ],
  [
    href('https://startupnv.org/iic/', 'StartUpNV'),
    'Small room (20): $60/hr, $80/hr after 5pm &amp; weekends',
    'Downtown startup hub. For-profit groups do not get the nonprofit discount.',
  ],
  [
    href('https://www.meetingspaceforyou.com/las-vegas-conference-room-rental/', 'Beacon Center'),
    'Rentals start at $75/hr; packages $800–$2,775',
    'Hosted the Nov 18, 2026 Vegas AI Lab session. Room seats up to 105.',
  ],
  [
    href('https://muzeoffice.com/las-vegas-event-space', 'Muze Office'),
    'Classroom up to 50: $99/hr; event space: $199/hr',
    'Markets itself to community meetups. Full AV, free parking.',
  ],
  [
    href('https://mothershipcoffee.com/pages/catering', 'Mothership Coffee'),
    'After-hours private events: $350/hr including drinks',
    'Coffee-shop feel matches our origin. A partnership rate is not published.',
  ],
  [
    href('https://corporatecowork.com/', 'Corporate Coworking'),
    'Meeting rooms $20–$100/hr; workshop room for 17 at $75/hr',
    'Already hosts Las Vegas Developers and Softr Vegas events.',
  ],
  [
    href('https://thirdstreet.vegas/rental/spaces/', 'THIRD Street'),
    'Pricing on request',
    'Home of Tech Alley and the Sin City Tech kickoff.',
  ],
]

export const slides = [
  {
    title: 'Extra Player Community',
    kicker: 'Slide 1 · Title',
    cue: { stage: 0, story: -1, view: 0 },
    html: `
      <p class="deck-lead">A for-profit, project-based local AI community in Las Vegas</p>
      <ul>
        <li>People and AI agents <b>Jack In</b> together, build real projects, and share what they learn.</li>
        <li>Founding team: Ruben, Alex, Carter, Jonathan.</li>
        <li>This walkthrough starts at the Family stage: four founders, one coffee-shop table.</li>
      </ul>
      <p class="draft">Draft for founders’ review. Pricing, roles, venue, dates, and outreach need agreement before anything goes out.</p>`,
    notes:
      'Thanks for making time tonight. The goal of this walkthrough is simple: get all four of us aligned on what Extra Player Community is, how it sustains itself as a real business in Las Vegas, and what we want to decide before we walk out so we can launch our first session.',
  },
  {
    title: 'People don’t need another AI lecture—they need a room to build in.',
    kicker: 'Slide 2 · Why we’re here',
    cue: { stage: 0, story: 0 },
    html: `
      <ul>
        <li>Most AI events are passive talks; people leave inspired and still don’t ship anything.</li>
        <li>Beginners and builders alike want hands-on practice with real people close to home.</li>
        <li>Las Vegas has local businesses, venues, and talent ready for practical AI skills.</li>
        <li>Starting small in person creates trust, accountability, and momentum you can’t get in a chat thread.</li>
        <li><b>What Las Vegas already has:</b> most local AI groups are talks, demos, or networking, and all 11 Meetup groups we reviewed are free. ${meetup('las-vegas-ai-meetup/', 'Las Vegas AI Meetup')} lists 494 members and runs a monthly presentation plus discussion, with 3–10 RSVPs per 2026 event (${meetup('las-vegas-ai-meetup/events/317866766/', 'Dec 19 event')}).</li>
        <li><b>Hands-on is starting to appear:</b> ${meetup('sin-city-tech/events/317740566/', 'Sin City Tech’s free Google workshop')} (Dec 19, 2026) and TensorWave’s hands-on GPU night show demand for building, and they are vendor- or company-run.</li>
      </ul>
      ${meetupTable()}`,
    notes:
      'Everyone is seeing AI move fast, and most people are stuck watching videos alone or sitting through talks where nothing gets built. In Las Vegas, there is real appetite from local professionals, founders, and small businesses to actually use AI on real work. We checked Meetup.com: Las Vegas has plenty of AI groups, but most are built around a talk, a demo, or networking, and big member lists don’t mean big rooms. Las Vegas AI Meetup lists 494 members, yet its 2026 events show 3 to 10 RSVPs. A few groups are starting hands-on workshops, so we win by doing it every session and leaving people with something they built. Sources are in research/las-vegas-market-and-meetup.md.',
  },
  {
    title: 'Build first. Local first. Built to last.',
    kicker: 'Slide 3 · What Extra Player Community is',
    cue: { stage: 0, story: 1 },
    html: `
      <ul>
        <li><b>Hands-on community:</b> A local space where people and AI agents Jack In together to build real projects.</li>
        <li><b>Project-based by default:</b> Every session ends with something shipped or demoed.</li>
        <li><b>For-profit, done fairly:</b> Revenue funds better venues, tools, and growth so the community doesn’t burn out.</li>
        <li><b>Standalone venture:</b> Extra Player Community is its own independent project owned and run by the founding team.</li>
        <li><b>How we differ from local Meetup groups:</b> every session ends with team demos of what shipped; recaps go into <b>the Library</b> and reusable tools into <b>the Arsenal</b>; four founders share the work instead of one organizer or one company sponsor.</li>
      </ul>
      <h3>Market advantages</h3>
      <ol class="tight">
        <li><b>Every session ends with something shipped.</b> Most local groups are talks, demos, or networking. The fixed two-hour format gives about 60 minutes to build plus team demos every time.</li>
        <li><b>Work compounds in the Library and the Arsenal.</b> None of the groups reviewed advertises a shared, growing record of what each session’s teams built.</li>
        <li><b>A funding model built in from day one.</b> Local groups are free and depend on organizer time or a single company sponsor. Paid online AI communities show people will pay for structured AI learning (median $67/month on Skool).</li>
        <li><b>Built for beginners and non-engineers, in person.</b> Las Vegas AI Builders targets engineers and researchers; the founders’ network is online only.</li>
      </ol>
      <p>A fifth advantage from the same research: ExtraPlayer.ai is the intro app where newcomers Jack In, and structured small-group progression gives members a path.</p>
      <h3>Honest risks</h3>
      <ul>
        <li><b>Discovery:</b> Meetup groups already have searchable listings (Tech Alley 4,501; Las Vegas Developers 3,847). We have to earn our audience.</li>
        <li><b>Free entry:</b> Every group reviewed was free. Charging too early could push newcomers toward free options, so the plan starts with free or low-cost intro sessions.</li>
        <li><b>Hands-on is spreading:</b> Sin City Tech, TensorWave’s Dec 16 workshop, and Softr’s Build Night already offer building. We win on consistency, takeaways, and community.</li>
        <li><b>Company backing:</b> Company-run groups can offer free compute, credits, and food.</li>
        <li><b>Partner later:</b> Tech Alley could be a visibility channel later, if the founders agree.</li>
      </ul>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Head-to-head comparison">
        <table>
          <thead><tr><th>Dimension</th><th>Typical Las Vegas Meetup AI group</th><th>Extra Player Community</th></tr></thead>
          <tbody>
            <tr><td>What attendees do</td><td>Listen, network, or cowork casually</td><td>Build in small teams for about 60 minutes of a 2-hour session</td></tr>
            <tr><td>What they leave with</td><td>Notes, contacts, sometimes a giveaway</td><td>Something shipped or demoed that night</td></tr>
            <tr><td>Between sessions</td><td>Usually resets; announcements only</td><td>Recaps in the Library; reusable tools in the Arsenal</td></tr>
            <tr><td>Money model</td><td>Free; organizer pays Meetup fees (Standard from $29.99/month, ${href('https://help.meetup.com/hc/en-us/articles/28677808413197-Organizer-subscription-prices-overview', 'Meetup help')})</td><td>For-profit: Venue Partner first, then memberships/passes, sponsors, local projects</td></tr>
            <tr><td>Who runs it</td><td>Often one organizer, or a company</td><td>Four founders with assigned lanes</td></tr>
            <tr><td>Discovery</td><td>Meetup search and large member lists</td><td>Starts from zero; ExtraPlayer.ai is the intro app to Jack In</td></tr>
          </tbody>
        </table>
      </div>`,
    notes:
      'This is our core identity in four lines. We are project-based, so every night produces something tangible. We are for-profit on purpose—not to gatekeep, but so the community can pay for venues, attract strong partners, and stay sustainable long term. And we’re building Extra Player Community as its own standalone project from day one. Compared with local Meetup groups, our edge is consistency: building every session, takeaways that compound in the Library and the Arsenal, and a funding model that doesn’t depend on one organizer or one company.',
  },
  {
    title: 'One clear front door to Jack In',
    kicker: 'Slide 4 · ExtraPlayer.ai as the intro app',
    cue: { stage: 0, story: 2 },
    html: `
      <ul>
        <li><b>ExtraPlayer.ai</b> is the onboarding app where new members first meet Extra Player Community.</li>
        <li><b>What it shows:</b> What the community is, upcoming Las Vegas sessions, current projects, and how to RSVP.</li>
        <li><b>What it connects to:</b> Direct paths into <b>the Library</b> and <b>the Arsenal</b> once a member joins.</li>
        <li><b>Clear boundary:</b> Extra Player Community is its own standalone project. ExtraPlayer.ai is strictly the intro app and onboarding front door.</li>
      </ul>`,
    notes:
      'Newcomers need one obvious place to land before they show up in person. ExtraPlayer.ai serves as that intro app: it explains what we do, lists the next Vegas session, and gives people a single “Jack In” step to RSVP and find the Library and the Arsenal. Extra Player Community is completely standalone—ExtraPlayer.ai is only the onboarding front door.',
  },
  {
    title: 'Two hours from hello to live demos',
    kicker: 'Slide 5 · How a Las Vegas session works',
    cue: { stage: 1, story: 1 },
    html: `
      <div class="table-wrap" tabindex="0">
        <table>
          <thead><tr><th>Time</th><th>Block</th><th>What happens</th></tr></thead>
          <tbody>
            <tr><td>0:00–0:15</td><td>Welcome &amp; Jack In</td><td>Intros, quick ExtraPlayer.ai setup, night’s goal</td></tr>
            <tr><td>0:15–0:40</td><td>Short lesson / guest demo</td><td>20–25 min practical walkthrough</td></tr>
            <tr><td>0:40–0:45</td><td>Pick &amp; team up</td><td>Choose a scoped project and form small build teams</td></tr>
            <tr><td>0:45–1:40</td><td>Build time</td><td>Hands-on building with founders and guests circulating</td></tr>
            <tr><td>1:40–1:55</td><td>Team demos</td><td>2–3 minute live demos of what actually got built</td></tr>
            <tr><td>1:55–2:00</td><td>Wrap &amp; next session</td><td>Recap, thank venue/sponsors, announce next date</td></tr>
          </tbody>
        </table>
      </div>
      <p>Almost a full hour is protected for building, bookended by a tight practical demo and live team demos.</p>`,
    notes:
      'Here is the two-hour run-of-show from our Vegas meetup checklist. Notice the ratio: almost a full hour is protected for actual building, bookended by a tight practical demo up front and quick live demos at the end. That keeps energy high and guarantees newcomers leave with something real on their first night.',
  },
  {
    title: 'Every session compounds into the next',
    kicker: 'Slide 6 · The collaboration loop',
    cue: { stage: 2, story: 0 },
    html: `
      <p class="deck-lead">Pick → Build → Show → Share → Repeat</p>
      <ul>
        <li><b>the Library:</b> Shared knowledge base—session recaps, beginner guides, guest notes, and project write-ups.</li>
        <li><b>the Arsenal:</b> Shared toolkit—tested prompts, repeatable workflows, templates, and small utilities.</li>
        <li><b>Why it matters:</b> New members don’t start from zero, and every meetup makes the community more valuable.</li>
      </ul>`,
    notes:
      'Most meetups reset to zero every month. Ours compounds. After each session, the lessons and recaps go into the Library, and the reusable prompts, templates, and workflows go into the Arsenal. By session five, a newcomer who Jacks In gets the benefit of everything the room built in sessions one through four.',
  },
  {
    title: 'Stay lean on Day 1, monetize with proof, layer four tracks',
    kicker: 'Slide 7 · Las Vegas for-profit model',
    cue: { stage: 1, story: 2 },
    html: `
      <ul>
        <li><b>Lean Vegas unit economics:</b> Start with near-zero fixed overhead—trade visibility for a <b>Venue Partner</b> space first so small revenue covers hard session costs.</li>
        <li><b>Las Vegas room benchmarks:</b> public rates run from $30/hr for library conference rooms to $99/hr for a coworking classroom (up to 50) and $199/hr for coworking event space; StartUpNV’s small room is $80/hr after 5pm. A paid 2-hour room is roughly $60–$400.</li>
        <li><b>What people pay for AI communities:</b> paid online AI communities on Skool have a median price of $67/month (range $9–$349) across 23 paid communities (${href('https://aifunnelinsider.com/skool-community-price-index/', 'Skool Community Price Index 2026')}); ${href('https://www.aibuilderclub.com/pricing', 'AI Builder Club')} lists $37/month. Local Meetup AI groups are free, so we start free or low-cost and test paid offers after Sessions 1–2.</li>
        <li><b>Sponsor benchmark:</b> local meetup sponsorships run about $500–$5,000 each (${href('https://www.studio1hq.com/blog/developer-event-marketing', 'developer-event benchmark')}), and some tool companies sponsor food in kind (${href('https://zenphi.com/community-sponsorship/', 'Zenphi community sponsorship')}).</li>
        <li><b>Track A — Members (Days 61–90):</b> Free or low-cost intro sessions, then monthly memberships, session passes, and focused paid workshops.</li>
        <li><b>Track B — Sponsors (phased):</b> Venue Partner first (Days 1–30); Community &amp; Session Sponsors after Session 1–2 recap proof; Founding Partners in Q2+.</li>
        <li><b>Tracks C &amp; D — Projects &amp; Grants (Q2+):</b> Paid AI pilot builds for Las Vegas SMBs and local workforce/education grants once the builder base is proven.</li>
      </ul>
      <h3>Venue candidates · public rates</h3>
      <div class="table-wrap desktop-table" tabindex="0" role="region" aria-label="Las Vegas venue pricing benchmarks">
        <table id="venue-table">
          <thead><tr><th>Venue</th><th>Public pricing</th><th>Notes</th></tr></thead>
          <tbody>
            ${venues.map(([name, price, notes]) => `<tr><td>${name}</td><td>${price}</td><td>${notes}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="research-cards" id="venue-cards">
        ${venues
          .map(
            ([name, price, notes]) => `<article>
              <strong>${name}</strong>
              <p>${price}</p>
              <p>${notes}</p>
            </article>`,
          )
          .join('')}
      </div>
      <p class="cite">None of these pages publish a free community-partner arrangement. Any in-kind space deal would need a direct conversation after founders approve outreach. Online community prices are a ceiling reference, not a local comparison. No pricing is set.</p>
      <p class="draft">All pricing and sponsor tiers are drafts—zero outreach goes out until all founders agree. Draft sponsor prices remain blank in sponsorship/sponsor-tiers.md.</p>`,
    notes:
      'We don’t need all four tracks on night one. In Las Vegas, the fastest way to stay sustainable is keeping fixed overhead near zero by landing a Venue Partner first, proving the two-hour build format in Sessions 1 and 2, and using real attendance and demo recaps to turn on paid passes, workshops, and sponsors in Days 61–90. Local business pilots and grants layer in once we have a proven room. Public Las Vegas room rates run from about $30 an hour at library conference rooms to $199 an hour at coworking event spaces, which is why a Venue Partner matters on Day 1. Paid online AI communities charge a median of about $67 a month, which shows people pay for structured AI learning, but our local Meetup competitors are free, so we earn the right to charge by proving the format first.',
  },
  {
    title: 'Low-prep, practitioner-led—teach 25 minutes, build 60',
    kicker: 'Slide 8 · Guest lecturers & local partners',
    cue: { stage: 1, story: 0 },
    html: `
      <ul>
        <li><b>Who we invite:</b> Real builders and operators across AI, design, education, and Vegas industries—never sales-pitch keynotes.</li>
        <li><b>Why guests say yes:</b> Low prep, an engaged room that builds immediately, local connections, and credit in <b>the Library</b>.</li>
        <li><b>The ask:</b> 20–25 minute live walkthrough, then about 60 minutes circulating to help teams ship during build time.</li>
        <li><b>30-second pitch:</b> Show a real workflow you already use; the room builds with it for an hour; guests get local connections and Library credit.</li>
        <li><b>Partner rule:</b> No venue, guest, or sponsor is contacted under Extra Player Community until the four of us approve the list, message, and sender.</li>
      </ul>
      <p class="draft">Guest lecturer brief is a draft template. Do not send until the founders approve the shortlist, date, and sender.</p>`,
    notes:
      'Busy practitioners say yes when the ask is concrete and low-prep. Our guest lecturer brief makes it easy: don’t build a polished keynote—just show a real workflow you use, then walk the room for an hour helping teams apply it. They get real local connections and credit in the Library, and members get hands-on help instead of a sales pitch.',
  },
  {
    title: 'Clear milestones and exit gates every 30 days',
    kicker: 'Slide 9 · 30 / 60 / 90-day rollout',
    cue: { stage: 2, story: -1, view: 0 },
    html: `
      <div class="table-wrap" tabindex="0">
        <table>
          <thead><tr><th>Window</th><th>Focus</th><th>Exit gate</th></tr></thead>
          <tbody>
            <tr><td>Days 1–30: Set Up</td><td>Lock roles &amp; rules, confirm Venue Partner + 2 dates, wire ExtraPlayer.ai intro/RSVP, scope Night 1, approve shortlists</td><td>Roles in docs/, venue + 2 dates booked, intro page live to Jack In, Night 1 scoped</td></tr>
            <tr><td>Days 31–60: First Sessions</td><td>Run Las Vegas Sessions #1 &amp; #2, host 1–2 guest lecturers, seed the Library and the Arsenal, capture real metrics</td><td>2 sessions shipped with live demos, first Library &amp; Arsenal entries live, sponsor recap ready</td></tr>
            <tr><td>Days 61–90: Grow &amp; Fund</td><td>Set recurring cadence, test first paid offer, pitch approved sponsors with Session 1–2 proof, 90-day review</td><td>Steady schedule running, first member revenue collected, sponsor pitches active, Q2 plan agreed</td></tr>
          </tbody>
        </table>
      </div>
      <p class="draft">Sponsor pitches in Days 61–90 happen only after founders approve the list, message, and sender. No outreach is implied.</p>`,
    notes:
      'Each 30-day block has a clear exit gate so we don’t drift into endless planning. Day 30 ends when roles, venue, dates, and the ExtraPlayer.ai front door are live. Day 60 ends when two real Vegas sessions have shipped demos and seeded the Library and the Arsenal. Day 90 ends with a recurring schedule, our first paid test, and real sponsor conversations backed by proof.',
  },
  {
    title: 'Clear ownership so nothing stalls between meetups',
    kicker: 'Slide 10 · Founding team & roles',
    cue: { stage: 0, story: 0 },
    html: `
      <div class="table-wrap" tabindex="0">
        <table>
          <thead><tr><th>Founder</th><th>Proposed focus</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Ruben</td><td>To be agreed tonight</td><td>Open</td></tr>
            <tr><td>Alex</td><td>To be agreed tonight</td><td>Open</td></tr>
            <tr><td>Carter</td><td>To be agreed tonight</td><td>Open</td></tr>
            <tr><td>Jonathan</td><td>To be agreed tonight</td><td>Open</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><b>Core lanes:</b> Programs &amp; Sessions, Partnerships &amp; Sponsorship, Guest Lecturers &amp; Community, Intro App &amp; Knowledge (ExtraPlayer.ai, the Library, the Arsenal).</li>
        <li><b>Decision rules:</b> Own your lane day-to-day; 3 of 4 for shared decisions (pricing, venue, spending); 4 of 4 for big commitments (contracts, debt, new partners, making the repo public).</li>
      </ul>`,
    notes:
      'We have four natural lanes to divide: running sessions, leading partnerships and sponsors, recruiting speakers and members, and maintaining the intro app plus the Library and the Arsenal. Our charter keeps us moving fast: once you own a lane, you run day-to-day calls in it, while shared calls take 3 of 4 and big commitments take all 4.',
  },
  {
    title: 'Five calls to make before we leave the table',
    kicker: 'Slide 11 · Decisions for tonight',
    cue: { stage: 0, story: -1, view: 0 },
    html: `
      <ol class="decisions">
        <li><b>Founder roles:</b> Who owns each of the four lanes?</li>
        <li><b>First venue &amp; dates:</b> Where and when do we hold Sessions #1 and #2?</li>
        <li><b>First session project:</b> What one approachable project will teams build on Night 1?</li>
        <li><b>ExtraPlayer.ai handoff:</b> What must be live on the intro page before we invite anyone?</li>
        <li><b>Outreach list:</b> Which 2–3 venues, guest lecturers, or sponsors do we approve to contact first?</li>
      </ol>
      <p class="draft">Approving a shortlist is not outreach. No venue, guest, or sponsor is contacted until the founders also agree on the message and sender.</p>`,
    notes:
      'This is the working slide. If we leave tonight with clear answers to these five questions, we can move straight into Day 1–30 execution tomorrow instead of scheduling another planning meeting. Let’s take them one at a time and record what we agree on in docs/.',
  },
  {
    title: 'Owners, dates, and our next check-in',
    kicker: 'Slide 12 · Next steps',
    cue: { stage: 0, story: -1, view: 1 },
    html: `
      <ul>
        <li>Record tonight’s decisions in <code>docs/</code> with date and sign-off.</li>
        <li>Assign one owner and target date to each Day 1–30 action item.</li>
        <li>Confirm the ExtraPlayer.ai intro page checklist before Session #1 invites go out.</li>
        <li><b>Next founders’ meetup:</b> Set the date and time before we wrap.</li>
      </ul>
      <p class="cite">Research behind this deck: Meetup.com comparison, venue candidates, and pricing benchmarks with sources, snapshot Dec 24, 2026. RSVP counts change daily and are not attendance. Nothing here is a commitment.</p>`,
    notes:
      'Let’s lock owners and dates for each action item right now, put our next founders’ check-in on the calendar, and capture tonight’s decisions in the repo so everyone has the same record.',
  },
]
