# Contributing to Bro's Weather App

Thanks for your interest! 🎉 Here's how you can help.

## 🐛 Reporting Bugs

Open an issue using the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md).

## ✨ Suggesting Features

Open an issue using the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md).

## 🔧 Pull Requests

1. **Fork** the repo & clone locally
2. **Create a branch**: `git checkout -b feature/my-feature`
3. **Follow the code style** — vanilla JS, 4-space indent, JSDoc comments
4. **Test manually** in Chrome, Firefox, and Safari
5. **Commit** with [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat: add 7-day forecast`
   - `fix: correct wind speed unit`
   - `docs: update README`
6. **Push** & open a PR with a clear description

## 📐 Code Style

- ES6+ only — no TypeScript, no bundlers
- Use `const`/`let`, never `var`
- JSDoc comments for every exported function
- Keep `js/` modules single-responsibility
- Test in at least 2 browsers before PR

## 🚫 Don't

- Don't add npm dependencies
- Don't commit secrets, keys, or `.env` files
- Don't reformat entire files in a PR

Thank you! ❤️
