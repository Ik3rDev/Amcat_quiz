# AMCAT Simulator

Ten numbered English quizzes for B1 to B2+ learners. Each 16-minute quiz has 16 activities: 12 objective questions (including six listening questions across two spoken passages) and four recorded speaking tasks (repeat, read aloud, short answer, and free speech). Strict mode is always active, and backward navigation is disabled. Students can screenshot or print the result card for their group. See [DESIGN_SPEC.md](DESIGN_SPEC.md) for the UI and interaction design.

The speaking formats draw on the official [AMCAT SVAR overview](https://www.myamcat.com/aspiration/featured_module/featured_module_SVAR.php). This is independent practice, not an official AMCAT test. The objective score is out of 12. Speaking completion is shown separately; a recording alone does not measure pronunciation, fluency, or an official SVAR score.

## Publish the website

Publish these files to the root of the `main` branch in [Ik3rDev/Amcat_quiz](https://github.com/Ik3rDev/Amcat_quiz): `index.html`, `styles.css`, `theme.css`, `quiz-data.js`, `app.js`, `config.js`, and `speaking-listening.html`. Keep GitHub Pages set to **Deploy from a branch → main → /(root)**. The site address stays `https://ik3rdev.github.io/Amcat_quiz/`.

The quizzes work without the AI service. Scores and attempts are saved in each student's browser using `localStorage`. Recording requires microphone permission and HTTPS. Recordings stay in memory until the page closes; they are sent for analysis only when the student requests AI feedback.

## Enable optional AI feedback

GitHub Pages cannot keep an API key secret, so the `worker/` directory contains a separate Cloudflare Worker. You need a Cloudflare account and an OpenAI API account with API access.

From the project folder, run:

```powershell
Set-Location .\worker
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENAI_API_KEY
npx wrangler secret put CLASS_ACCESS_CODE
```

Wrangler will prompt for each secret value. **Never put either secret in a file committed to GitHub.** Use a unique class access code and share it privately with students. Set an API spending limit in your OpenAI account before inviting the group.

Copy the Worker URL returned by `npx wrangler deploy` into `config.js` as `window.AMCAT_AI_ENDPOINT`. Commit and push `config.js` to `main` again. The result screen will then offer an optional **Get AI feedback** button. The Worker transcribes any of the four submitted recordings and generates feedback for the whole quiz. It does not change the objective score or claim to measure pronunciation from a transcript.

## Local checks

Run `node --test tests/site.test.mjs`. No package installation is needed for the test suite with Node.js 20 or later.
