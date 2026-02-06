# React + Vite

## Assessment AI / Questions not loading (Gemini setup)

This project generates assessment questions **directly from Gemini in the browser** (see `src/lib/gemini.js`).  
If you don’t configure the API key, the app will fail to generate questions and you may see “No Questions Found”.

Create a `.env` file in the project root (same level as `package.json`) and add:

```bash
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
```

Then restart the dev server:

```bash
npm run dev
```

### If you see 429 “Quota exceeded” (limit: 0)

If the console shows a Gemini error like:
- `You exceeded your current quota...`
- `Quota exceeded ... limit: 0`

That means your **Google Cloud / Gemini API project has no active quota** (often because billing isn’t enabled, the API isn’t enabled, or you’re using a key from a project with 0 free-tier quota).

Fix:
- Ensure **Gemini API is enabled** for the project in Google Cloud / AI Studio
- Ensure **billing is enabled** (or use a project/key that has quota)
- Check usage + limits in the console links from the error message

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
