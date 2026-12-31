# exam-forge

A web app for practicing any kind of exam. The questions come from JSON files, along with any images they need, and the app turns them into an interactive practice test.

It is a static site: there is no server, no account and no database. Your progress stays in your browser.

## Features

- **Any exam, any subject:** the app is not tied to a specific exam or provider.
- **Different kinds of questions:** single and multiple choice, true or false, ordering, drag and drop, and choosing an option for each gap.
- **Browse the questions:** filter them by number or type, answer them one by one and see the solution whenever you want.
- **Study rounds:** choose a batch of 50 questions or how many you want, in order or shuffled.
- **Exam simulation:** 30 random questions, without solutions or results until the end.
- **Score:** points out of 100, the questions to review and a new round with only the ones you failed.
- **Study progress:** see what you have mastered, what you are learning and what is left.
- **Spaced reviews:** questions come back after 1, 3 and 7 days, or on the same day if you fail them.
- **Resume later:** go on with an unfinished round, even after closing the browser.
- **English and Spanish**, on desktop and mobile.

## How the progress works

An answer is saved when you go on to the next question of a round. Questions answered from the list, outside a round, do not count.

| Answer | Next review |
|---|---|
| Wrong, or after seeing the solution | Same day |
| First correct answer | 1 day later |
| Second correct answer, on another day | 3 days later |
| Third correct answer, on another day | 7 days later, and the question is mastered |

A mistake, or seeing the solution first, starts the count again.

The progress is saved in the `localStorage` of the browser, separately for each exam. It is not shared between browsers or devices, and it is lost if you delete the data of the site.

## Tech stack

- React 19 and React Router 7
- TypeScript 6
- Vite 8
- Tailwind CSS 4
- i18next
- SweetAlert2
- ESLint 10

## Getting started

Requires Node.js 22.13 or later in the 22.x line, or Node.js 24 or later.

```bash
git clone https://github.com/jhonv4sq/exam-forge.git
cd exam-forge
npm install
npm run dev
```

Then open `http://localhost:5173/exam-forge/`. The repository does not include any questions, so the list of exams starts empty.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint the code with ESLint |
| `npm run deploy` | Build and publish to GitHub Pages, in the `gh-pages` branch |

The `gh-pages` branch only keeps the last deploy. To publish under another address, change `base` in `vite.config.ts`.

## Project structure

```text
src/
├── components/   Reusable components
├── config/       Languages setup
├── css/          Global styles
├── locale/       Texts in English and Spanish
├── utils/        Rounds, grading, progress and storage
└── views/        One component per page
```
