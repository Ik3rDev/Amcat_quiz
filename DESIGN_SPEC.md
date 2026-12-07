# AMCAT Simulator: UI/UX specification

## Purpose

Provide a calm, accessible English assessment experience for an academy group. The simulator has ten numbered quizzes for B1 through B2+ learners. Each quiz includes Grammar, Vocabulary, Reading, Listening, and Repeat tasks. The interface is inspired by the supplied TELUS color palette; it is an independent academy project.

## Visual system

| Use | Color | Role |
| --- | --- | --- |
| Primary canvas | `#FFFFFF` | Question workspace and result cards |
| Secondary canvas | `#F7F7F8` | Overview sidebar and supporting panels |
| Structural purple | `#4B286D` | Assessment header, headings, selected answers |
| Accessible action green | `#2B8000` | Save & Next and submit actions |
| Accent green | `#66CC00` | Progress and chart fills only |
| Primary text | `#2A2C2E` | Questions and answer text |
| Secondary text | `#54595F` | Instructions and supporting labels |
| Control border | `#71757B` | Radio and status borders |
| Divider | `#D8D8D8` | Card and panel boundaries |

The body uses a system sans serif stack led by Helvetica Neue. Question text is at least 21 px on a narrow phone and 29 px on a wide screen. Purple on white, green `#2B8000` on white, and secondary grey on white meet the WCAG AA normal-text contrast target. Bright `#66CC00` is a visual fill, never the sole carrier of information; progress and chart values are also written in text.

## Wireframes

### Quiz selection

1. Brand header and a short introduction.
2. Name field and strict-mode notice.
3. Ten numbered quiz cards showing level and focus.
4. Local result history with a link to reopen each result.

### Active assessment: desktop

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ AP  Quiz # / current module     Question 3 of 7  ███░░░  08:42 ⚑ Overview│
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

The result first shows the objective score, Listening score, Repeat completion, and a specific study tip. Below are time spent on each question and module strength bars with written fractions. A percentile is shown as **N/A** because the site has no comparable cohort; estimating one from an individual's score would be misleading. The final review lists correct answers and explanations. A print action supports sharing a result screenshot or printout. Optional AI feedback appears only when a feedback endpoint is configured.

## Behavior and states

- Starting a quiz requires a name, microphone permission, and browser speech playback.
- The timer starts at 12 minutes and switches to a high-contrast alert at 2 minutes remaining.
- A learner can select or clear the current answer, flag it, and save it when advancing. Previous questions cannot be revisited.
- Listening uses browser speech synthesis. Repeat uses a microphone recording and shows the original sentence after recording.
- Copy, cut, paste, a window switch, or leaving the page ends the attempt. This is a browser-level practice rule, not a secure proctoring guarantee.
- The result is stored locally in the same browser. Clearing browser storage removes it.
- Feedback from the optional Worker analyzes the objective answers and, when available, the Repeat recording. It does not change the objective score.

## Implementation

The screen is implemented in `index.html`, `styles.css`, and `app.js` with no build step, so it works on GitHub Pages. `quiz-data.js` supplies the ten assessments. The optional API lives in `worker/feedback.mjs` and must be deployed separately to enable AI feedback. Run `node --test tests/site.test.mjs` for the local behavior and Worker checks.
