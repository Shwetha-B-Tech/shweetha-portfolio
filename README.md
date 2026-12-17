# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## AI assistant setup

The portfolio assistant works in preview mode with local sample replies. To enable live OpenAI responses, configure the server-side API key; never add the key to client-side code or commit it to the repository.

1. Create an OpenAI API project and API key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys), and enable billing for the model you plan to use. API usage may incur charges.
2. In PowerShell, run `Copy-Item .env.example .env`, then open `.env` and set `OPENAI_API_KEY`. Keep the key private.
3. Run `npm install`, then `npm run dev`. This starts the Vite website and local API server.
4. Open `http://localhost:5173/` and use the assistant launcher to try text chat.

For a single-service deployment such as Render, use `npm ci && npm run build` as the build command and `npm start` as the start command. Set `OPENAI_API_KEY` and `ALLOWED_ORIGINS` in the hosting provider's environment settings; set `ALLOWED_ORIGINS` to the exact HTTPS origin of the deployed portfolio. For Render, set `TRUST_PROXY=1` so request limits can use visitor IP addresses. Do not commit `.env` or paste an API key into chat.

## Resume PDF

The downloadable resume is `public/resume.pdf`. After editing its content in `scripts/generate-resume.js`, run `npm run generate:resume` to regenerate the PDF.
