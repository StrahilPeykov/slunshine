# Ally · SlunShine

The release site for Ally’s debut single, **Любов, любов**. Built with Next.js App Router and React.

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` for local development. Run `npm run lint` and `npm run build` before release. Serve the production build with `npm start`.

Release wording and official links live in `src/content/site-content.ts`. The campaign artwork and self-hosted teaser are in `public/release`.

The silver disc switches from the teaser to the official video at the configured premiere time, including for visitors who already have the page open. The song URL, premiere time and announcement are in `src/content/site-content.ts`. Clear the URL and redeploy to restore the teaser.

## Release analytics

The footer’s Privacy & analytics link opens the browser’s opt-in setting. PostHog release events, Vercel Web Analytics and Speed Insights run only on opted-in visits. In Vercel’s Production environment, set `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` to the public project token and `NEXT_PUBLIC_POSTHOG_REGION` to `eu` or `us`, then redeploy. PostHog events are disabled when the token is absent.

Use a PostHog funnel from `release_visit` to `teaser_start` to `teaser_complete` before release, or from `release_visit` to `listen_click` after release. Each page load gets a fresh ID held in memory, so these rates are per visit and each step counts once per visit. The silent homepage portrait has no playback tracking.

Break down a funnel by `source` or `placement`. For social links, use `utm_source=instagram`, `tiktok`, or `youtube` and `utm_content=bio`, `story`, or `description`. Example: `https://slunshine.com/?utm_source=instagram&utm_content=story`.

The footer email records `booking_click`. Artist profile links record `social_click` once per destination per visit. Both count clicks, not completed emails or follows.
