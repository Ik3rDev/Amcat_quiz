# AMCAT Simulator: UI/UX specification

## Purpose

Provide a focused English assessment experience for an academy group. The simulator has ten numbered quizzes for B1 through B2+ learners. Each quiz has 12 objective questions and four recorded speaking tasks within a 16-minute limit. Objective questions include Grammar, Vocabulary, Reading, and two Listening passages. Speaking covers repeat, read aloud, short answer, and free speech. These task types are informed by the [official AMCAT SVAR overview](https://www.myamcat.com/aspiration/featured_module/featured_module_SVAR.php); this site is independent practice, not an official or adaptive AMCAT test. The interface uses a dark, restrained visual system that gives questions and actions clear priority.

## Visual system

| Use | Color | Role |
| --- | --- | --- |
| Primary canvas | `#090B0C` | Page and question workspace |
| Raised surface | `#111518` | Panels, sidebar, and result cards |
| Secondary surface | `#171C20` | Quiz choices and supporting content |
| TELUS purple | `#4B286D` | Filled status states and deep accents |
| Light purple | `#D4A9F1` | Primary actions, progress, and selected states on dark surfaces |
| Primary text | `#F2F4EF` | Questions and answer text |
| Secondary text | `#A8B3B2` | Instructions and supporting labels |
| Control border | `#596569` | Options and status controls |
| Divider | `#303A3E` | Panel boundaries |

The body uses a system sans serif stack led by Inter or Segoe UI. Question text is at least 21 px on a narrow phone and 29 px on a wide screen. Light text and light purple are used against dark surfaces for strong contrast. Progress and chart values are also written in text, so color is never the sole carrier of information. Print styles switch results to a light background.

## Wireframes

### Quiz selection

1. Brand header and a short introduction.
2. Name field and strict-mode notice.
3. Ten numbered quiz cards showing level and focus.
4. Local result history with a link to reopen each result.

### Active assessment: desktop

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ AP  Quiz # / current module    Question 3 of 16  ███░░░  12:42 ⚑ Overview│
├───────────────────────────────────────────────────┬──────────────────────┤
│ Module / question number                          │ Question overview    │
│                                                   │ 1  2  3  4  5  6  7 │
│ Large question prompt                             │ Status legend        │
│ Reading passage or audio controls when needed     │ Simulator rules      │
│                                                   │                      │
│ ○ Large answer card                                │                      │
│ ◉ Selected answer card                             │                      │
│ ○ Large answer card                                │                      │
├───────────────────────────────────────────────────┴──────────────────────┤
│ Clear Response                         Your answer is saved   Save & Next │
└──────────────────────────────────────────────────────────────────────────┘
```

The question takes about 70% of the available width. The overview takes about 30% and can be collapsed. The header and action bar remain visible while scrolling. The overview numbers show status but are not navigation links, because backward navigation is disabled.

### Active assessment: phone

The header stacks the module and timer above the progress bar. The question occupies the full width. The overview becomes a panel below the question and can be hidden using the Overview button. The bottom actions remain visible. Answer cards keep large touch targets.

### Results

The result first shows the objective score, Listening score, Speaking recording completion, and a specific study tip. Below are time spent on each activity and module strength bars with written fractions. Speaking completion is never presented as pronunciation or fluency proficiency. A percentile is shown as **N/A** because the site has no comparable cohort; estimating one from an individual's score would be misleading. The final review lists correct answers and explanations. A print action supports sharing a result screenshot or printout. Optional AI feedback appears only when a feedback endpoint is configured.

## Behavior and states

- Starting a quiz requires a name, microphone permission, and browser speech playback.
- The timer starts at 16 minutes and switches to a high-contrast alert at 2 minutes remaining.
- A learner can select or clear the current answer, flag it, and save it when advancing. Previous questions cannot be revisited.
- Listening uses browser speech synthesis for two passages. Each speaking task uses a separate microphone recording. Repeat shows the original sentence after recording; read aloud shows its sentence before recording.
- Copy, cut, paste, a window switch, or leaving the page ends the attempt. This is a browser-level practice rule, not a secure proctoring guarantee.
- The result is stored locally in the same browser. Clearing browser storage removes it.
- Feedback from the optional Worker analyzes the objective answers and, when available, the four speaking recordings. It does not change the objective score and cannot infer pronunciation or fluency from a transcript.

## Implementation

The screen is implemented in `index.html`, `styles.css`, `theme.css`, and `app.js` with no build step, so it works on GitHub Pages. `theme.css` contains the current dark visual system. `quiz-data.js` supplies the ten assessments. The optional API lives in `worker/feedback.mjs` and must be deployed separately to enable AI feedback. Run `node --test tests/site.test.mjs` for the local behavior and Worker checks.
