<h1 align="center">Token Estimator</h1>

<p align="center">
  <strong>Paste any text and see roughly how many AI tokens it uses, and how much of a model's context window it fills.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License">
  <img src="https://img.shields.io/badge/open%20source-yes-brightgreen.svg" alt="Open source">
  <img src="https://img.shields.io/badge/PRs-welcome-ff69b4.svg" alt="PRs welcome">
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg?logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6.svg?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4.svg?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Vite-646CFF.svg?logo=vite&logoColor=white" alt="Vite">
</p>

<p align="center">
  <!-- Add the live demo link here after deploying -->
  <strong>Live demo: https://darsh-sudo-cloud.github.io/token-estimator/</strong>
</p>

---

## Description

Token Estimator is a small web app that shows roughly how many tokens a piece of text uses. AI models read text in tokens, and each model has a limit called a context window. Paste your prompt to check whether it fits before you send it. The app also shows word, character, sentence, and line counts, plus an estimated reading time.

Everything runs in your browser. Your text is never sent to a server, and no API key or account is needed.

## Overview

The app estimates tokens by dividing the character count by 4 and rounding up, a common rule of thumb for English text. Choose a context window size (4K, 8K, 32K, or 128K tokens) and the app shows what percentage of it your text uses. When usage reaches 90%, the bar and percentage turn red as a warning.

The estimate is approximate. Each model uses its own tokenizer, so exact counts vary, especially for code, non-English text, and emoji.

## Features

- **Live token estimate:** Updates as you type.
- **Context window usage:** Choose 4K, 8K, 32K, or 128K tokens and see the percentage used, with a progress bar.
- **Near-limit warning:** The bar and percentage turn red at 90% or higher.
- **Text statistics:** Words, characters, sentences, lines, and estimated reading time.
- **Clear button:** Empties the text box in one click.
- **Responsive layout:** The stat cards adjust from two columns on phones to three on wider screens.
- **Private by design:** Everything runs in the browser. Nothing is uploaded.

## Limitations

- **The estimate is approximate:** The 4-characters-per-token rule works best for English prose. Code, other languages, and emoji can differ noticeably from a real count.
- **Context sizes are fixed:** The app offers four preset sizes. It doesn't yet support every model's exact limit.
- **No history:** Text is cleared when you refresh the page. Nothing is saved between sessions.
- **Modern browsers only:** The app uses current JavaScript and CSS features.

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 18 or newer
- [Git](https://git-scm.com)
- A modern web browser (Chrome, Edge, Firefox, or Safari)

### Run it locally

```bash
# 1. Clone the repository
git clone https://github.com/Darsh-sudo-cloud/token-estimator.git
cd token-estimator

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

To create a production build:

```bash
npm run build
```

## Project structure

```
token-estimator/
├── index.html              Page template
├── vite.config.ts          Vite setup with React and Tailwind plugins
├── src/
│   ├── main.tsx            App entry point
│   ├── App.tsx             Main screen and state
│   ├── App.css             Tailwind import
│   ├── stats.ts            Text analysis and token estimate
│   ├── types.ts            Shared TypeScript types
│   └── components/
│       └── StatCard.tsx    Reusable stat card
├── package.json
└── README.md
```

## How it works

1. You paste or type text into the box.
2. `analyzeText` in `stats.ts` counts characters, words, sentences, and lines.
3. The estimated token count is the character count divided by 4, rounded up.
4. The context window you select, typed as `ContextWindow` in `types.ts`, determines the percentage shown.
5. React recalculates everything on each change, so the numbers always match the text.

## Open source

Token Estimator is open source under the MIT License. You can use it, read and modify the code, and share your own versions, as long as the license notice is kept.

## Contributing

Contributions are welcome, including small fixes and documentation improvements.

1. Fork the repository and create a branch for your change.
2. Make your change and test it with `npm run dev`.
3. Open a pull request with a short description of what changed and why.

For larger changes, please open an issue first so we can discuss the approach.

### Good first issues

- Add the exact context limits for a few popular models.
- Add a "Copy stats" button.
- Save the last text to `localStorage` so it survives a refresh.
- Add a dark and light theme switch.

## Roadmap

- A live demo on GitHub Pages or Vercel
- Model presets with their real context limits
- Support for a more accurate tokenizer
- Shareable links that encode the text in the URL

## Acknowledgements

- [React](https://react.dev/), [Vite](https://vite.dev/), and [Tailwind CSS](https://tailwindcss.com/) for the tools that power the app

## Author

Made by **Darsh Vora**.

## License

Released under the [MIT License](LICENSE).
