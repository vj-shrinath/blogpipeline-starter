# BlogPipeline Starter Template 🚀

Welcome to the **BlogPipeline Starter Template**. This repository provides an instantly deployable, premium frontend and embedded CMS (Sanity Studio) perfectly pre-configured to work with the **BlogPipeline AI Engine**.

## What's Included

- ⚡️ **Next.js 14 App Router:** Ultra-fast, SEO optimized frontend.
- 🎨 **Premium Styling:** Built with Tailwind CSS and Framer Motion for a 10/10 reading experience out of the box.
- 🗄️ **Embedded Sanity Studio v3:** Manage your content at `/studio` on the exact same domain. No separate CMS hosting required.
- 🤖 **AI-Ready Schema:** Our Sanity schema is specifically designed to accept the rich text, specialized metadata (SEO, Translation, Location) and dynamic structures outputted by BlogPipeline.

## 1-Click Deploy

You can deploy this entire stack to Vercel in less than 2 minutes. The deployment process will automatically create your Sanity Database and launch your live blog.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fblogpipeline-starter&project-name=my-ai-blog&env=NEXT_PUBLIC_SANITY_PROJECT_ID,NEXT_PUBLIC_SANITY_DATASET)

## Connecting to BlogPipeline SaaS

Once deployed:
1. Log in to your actual Sanity Account (sanity.io) to find your generated `Project ID`.
2. Generate an `API Token` with **Editor** permissions.
3. Paste these credentials into the **BlogPipeline SaaS dashboard** under "Connected Sites".
4. Generate an article. Watch it appear live on your elegant new Next.js site instantly!

## Local Development

If you want to customize the design or add features:

```bash
npm install
npm run dev
```

Your site runs at `http://localhost:3000`
Your studio runs at `http://localhost:3000/studio`
