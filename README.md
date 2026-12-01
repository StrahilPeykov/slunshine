# Ally · SlunShine

The release site for Ally’s debut single, **Любов, любов**. Built with Next.js App Router and React.

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` for local development. Run `npm run lint` and `npm run build` before release. Serve the production build with `npm start`.

Release wording and official links live in `src/content/site-content.ts`. The campaign artwork and self-hosted teaser are in `public/release`.

On release day, paste the song’s public URL into `recordingUrl` in `src/content/site-content.ts` and redeploy. The silver disc will link directly to the song, and the homepage and share descriptions will announce the release. Clear the URL to restore the teaser.
