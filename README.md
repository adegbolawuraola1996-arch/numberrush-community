# NumberRush Community

**Making mathematics accessible, one question at a time.**

NumberRush Community is an independent, early-stage, open-source maths practice project for learners building confidence with Foundation GCSE mathematics. It is inspired by the educator's existing Number Rush classroom prototype, but is a separate edition with original questions and no classroom records.

## Try the project locally

Requirements: Node.js 20+ (for automated tests) and Python 3 (for the local static web server). No package installation or backend service is required.

```bash
npm test
npm start
```

Visit `http://localhost:8000`. The page uses JavaScript modules, so serve it over HTTP rather than opening the HTML file directly. It can also be hosted by a static website provider such as GitHub Pages.

## What works in v0.1.0

- Nine practice topics: number calculations, fractions, percentages, algebra, probability, measures/geometry, ratio, rounding and statistics.
- Two intended difficulty bands (Grades 1–2 and 3–4); these are indicative, not independently validated exam-grade mappings.
- Mixed-topic rounds of 5, 10, or 15 procedurally generated questions.
- Immediate explanatory feedback and a printable review of questions to revisit.
- Untimed, keyboard-friendly practice with readable typography, mobile layouts and no public leaderboard.
- No login, analytics, personal information, remote question service, or persistent learner records. Answers are held only in page memory and disappear when the page is refreshed.

Questions are original practice items and not copied from official papers. NumberRush is supplemental learning material, not a replacement for a curriculum, teacher judgement or official exam preparation.

## GitHub Pages deployment

The maintainer can select **Settings → Pages → Deploy from a branch → main → / (root)**. The project uses relative module and stylesheet paths and requires no build step. After deployment, verify that practice, feedback and review work on the published URL.

See [PRIVACY.md](PRIVACY.md) for browser data handling and hosting caveats.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned curriculum coverage, additional accessibility review, classroom pilot evaluation, and a contributor-friendly question-bank format.

## Contributing

Teachers, learners, accessibility reviewers and developers are welcome to suggest improvements. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

The initial release is a small demonstration, not an established open-source community. No user counts, downloads, independent contributors or adoption statistics are claimed.

## Licence

The project is licensed under MIT; see [LICENSE](LICENSE).

## Validation and limits

Run `npm test` for the maths-engine and simulated UI-controller tests. These check generated answers, parsing, settings, feedback, skipped questions, scoring and restarting. The controller test uses a small fake DOM; it does not replace real browser checks or a screen-reader/accessibility audit. Grade bands are indicative and need educator review.
