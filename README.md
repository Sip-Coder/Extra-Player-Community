# Extra Player Community

A for-profit, project-based local AI community in **Las Vegas**. People and AI agents **Jack In** together, build real projects, and share what they learn.

## Explore the 3D world

The founders’ presentation is a standalone Three.js app, not the ExtraPlayer.ai onboarding site. Its five growth stages are inspired by Reid Hoffman and Chris Yeh’s *Blitzscaling: The Lightning-Fast Path to Building Massively Valuable Companies* (2018). The scenes, people depicted, metrics, chapter locations and partnerships are illustrative, not commitments or reports of current operations.

With Node.js 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173`. Drag to orbit, scroll or pinch to zoom, and choose **+** pins to read stories. Switch stages using the bottom controls or arrow keys. **Play scenario** starts a guided tour through every story pin on the current stage; **Play full journey** tours all 21 story pins from Family through Nation, with a stage name and scene counter, pause, and manual stepping. The sliders beside Play scenario open the scenario director. Pick a stage and one of its scripted scenarios, inspect its goal and funding, then play or step through it. On the **Family** stage, **Pitch Deck** opens the 12-slide founders' presentation beside the 3D world: Autoplay advances slides with the matching 3D cues, arrow keys or Prev/Next step slides, the jumper skips ahead, Speaker Notes expand for Jonathan, and Esc closes the deck. Slide changes gently cue the coffee shop, coworking, Library, and later growth stages. A mute button in the top-right toolbar silences the original coffee-shop soundtrack, which rotates through 10 original pieces. Use **H** for presentation mode and **Esc** to return. The world supports reduced motion and offers a reading view when WebGL 2 is unavailable.

`npm run build` produces a static `dist/` directory with relative asset paths, including local fonts. Use `npm run preview` to check it on port 4173. Both servers respect `PORT`. Only `dist/` is needed on a static host; no backend or external services are required. Obtain founder approval before public release.

Run `npx playwright install chromium` once, then `npm test` to build and test the production app on desktop and mobile. Alternatively set `CHROME_BIN` to an existing Chrome executable.

The five stages, stories, shot sequences and illustrative metrics live in `src/stages.js`. `src/worlds.js` builds each miniature; `src/scene.js` handles lighting, navigation and projecting pins into the view.

## Mission

Teach people AI by building with it. Every meetup and every project should leave members with something they made, a new connection, or a skill they can use the next day.

## Founding members

- Ruben
- Alex
- Carter
- Jonathan

## ExtraPlayer.ai: the intro app

**ExtraPlayer.ai** is the front door. New members start there to learn what Extra Player Community is, see current projects and upcoming sessions, and Jack In for their first night.

Extra Player Community is its own standalone project, separate from ExtraPlayer.ai. ExtraPlayer.ai is only used as the intro app and onboarding front door.

## Built for

- **Funding**: a for-profit model with clear revenue tracks.
- **Sponsorship**: local businesses, venues, and AI tool companies.
- **Guest lecturers**: practitioners who teach and demo at our sessions.
- **Collaboration**: members, founders, and partners building projects together.

## Folder map

| Folder / file | What's inside |
| --- | --- |
| `PLAN.md` | The simple plan for Extra Player Community |
| `docs/founding-charter.md` | Operating principles and decision rules for the four founders |
| `projects/` | Project template and home for community AI projects |
| `sponsorship/` | Draft sponsorship and funding overview and sponsor tiers |
| `speakers/` | Guest lecturer brief and speaker planning |
| `events/` | Las Vegas session run-of-show and meetup checklist |
| `app/` | How ExtraPlayer.ai works as the intro app and onboarding hub |
| `presentation/` | Slide-by-slide outline for the founders' meetup; the same deck opens from the Family stage in the 3D world |
| `research/` | Las Vegas Meetup.com, venue, and pricing research with source URLs |
| `library/` | **the Library**: shared guides, notes, and learning resources |
| `arsenal/` | **the Arsenal**: shared prompts, workflows, and reusable tools |

## How collaborators Jack In

1. Start at ExtraPlayer.ai and learn what we're building.
2. Come to a Las Vegas session, or ask a founder for an intro.
3. Pick a project, or propose one with `projects/PROJECT_TEMPLATE.md`.
4. Share what you learn in the Library, and add anything reusable to the Arsenal.

## Status

Private working repo for the founding team. Sponsorship, speaker, and event materials here are **drafts**; nobody has been contacted.
