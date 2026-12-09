# Well Said!

**Short, swipeable lessons that help non-native professionals sound clear, confident and natural in English, at work and in everyday life.**

**Live demo:** https://nikhilochani.github.io/well-said-showcase/ (works on phone and desktop; progress saves in your browser)

<p>
<img src="screenshots/1-home.png" width="200" alt="Home screen">
<img src="screenshots/3-card.png" width="200" alt="Lesson card with Compare versions">
<img src="screenshots/4-question.png" width="200" alt="Test question">
<img src="screenshots/5-see-why.png" width="200" alt="See why: each wrong option explained">
</p>

## The problem

Non-native professionals are usually understood, but small things undercut them: a hedge that makes a sound recommendation sound unsure, an extra apology, a stiff phrase in a friendly chat, a missing "the". Most English apps teach vocabulary lists. Few teach **how a sentence lands** in a real situation.

## The product

| | |
|---|---|
| **Lessons** | 39 lessons, 390 examples. Each card shows the situation, what to say, and one line on why it works. |
| **Compare versions** | Every card shows the better version next to realistic near-misses, each labeled with its one flaw ("Hedged twice", "Extra article"). |
| **Work / Life** | Each lesson has workplace and everyday examples. |
| **Test me** | 156 questions. All options look plausible; only one is right. "See why" explains every wrong option and names the common mistake behind it. |
| **Feed** | All examples in one swipeable stream, with a two-question check after every five cards: built to replace a scrolling habit with a learning one. |
| **Phrase capture** | Heard a great phrase? Type or dictate it on the Home screen and it's saved to your Vault. |
| **Built-in guide** | A help button on every screen explains what each element means; it opens automatically on the first visit. |
| **Progress** | Answer streaks, skill rings, lesson mastery, accuracy by skill, a 30-day activity view and a "Focus next" list. |

**What it covers**

- **Spoken:** Think, then speak · Transitions · Sound neutral and positive · Natural phrasing · Workplace moments (saying no, meetings, peer vs. senior, owning a miss)
- **Grammar:** Small words (articles, prepositions, missing words) · Verbs (tense, agreement, modals) · Sentence shape (question order, plurals, word forms)

## How it was built

**Data first.** The lesson structure comes from an analysis of real-world messages written by a non-native professional. A coding framework of 38 patterns in four families (structure, tone, phrasing, grammar) was used to tag every message, and each pattern maps to a lesson. The app teaches what the data showed, not a generic syllabus.

**AI as the build team, with a product owner in charge.** Everything was built by directing AI (Claude): design prototypes, code and content. Product decisions, scope and quality calls stayed with the product owner, and every release followed a lightweight product process: backlog, release notes, changelog and a decisions log.

**Quality control on AI output.** Content was written by parallel AI writers working from one brief and an approved gold-standard lesson. Independent AI reviewers then checked every card and question against a written quality bar:

1. All options are plausible; no strawmen.
2. Each wrong option has exactly one flaw.
3. The right answer matches the register (friend, team or senior leader).
4. Options look alike, so the answer can't be spotted by its form.
5. Hard but fair: exactly one defensible answer.

The reviewers fixed about one in four questions before release. The most common failures were a wrong option a native speaker could defend, and wrong options with two flaws instead of one.

**Design by prototype.** Three visual directions were built and compared side by side; the "Graphite" look won: charcoal ground, frosted bars, a serif for phrases, amber reserved for rewards.

## Release history

| Version | Date | Highlights |
|---|---|---|
| v0.1 | Dec 4, 2026 | Proof of concept: lessons, tests, phrase vault, streaks |
| v0.2 | Dec 5 | UI rebuild: tab bar, swipe lessons, Test me, Feed with checks, group versions |
| v0.2.1 | Dec 5 | Native iPhone prototype in SwiftUI |
| v0.3 | Dec 7 | Graphite design, data-driven lesson structure, rewards, progress analytics |
| v0.3.1 | Dec 7 | Harder, fairer questions: new quality bar across all lessons, per-option explanations |
| v0.3.2 | Dec 7 | Transitions skill (4 lessons) |
| v0.3.3 | Dec 9 | Privacy hardening: personal data kept out of the page |
| v0.3.4 | Dec 9 | App name and tagline, tile layout for categories, voice input for saving phrases, a "what am I looking at?" guide on every screen |

**Next:** writing practice with feedback, which also makes it possible to measure improvement over time; an "Ask Claude" helper on every card; iPhone sync.

## Under the hood

- One self-contained page (`index.html`): HTML, CSS and JavaScript, no framework, no build server.
- All content lives in `src/content.json`; `node src/build.js` validates it (10 examples and 4 questions per lesson, no question reusing an example's text) and injects it into `src/template.html`.
- Progress is stored in the browser (localStorage). When the app runs as a Claude artifact, it also syncs through the user's Claude account and enables text-to-speech, dictation and AI explanations.
- Accessible by default: keyboard navigation, reduced-motion support, ARIA labels.

```
index.html          the app (built file)
src/content.json    categories, skills, lessons, examples, questions
src/template.html   page template with a __DATA__ placeholder
src/build.js        validate + build
screenshots/        images used above
```
