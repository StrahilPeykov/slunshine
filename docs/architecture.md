# Architecture

The home route renders a release poster, artist introduction and contact details. The silent portrait plays once and holds its final frame. Visitors who prefer reduced motion see that pose from the start. The teaser player uses a separate native video element inside a modal dialog. Its link opens the MP4 directly when JavaScript is unavailable.

The campaign shares its release information between the page and social metadata through `src/content/site-content.ts`. The previous collaboration URL redirects to the contact section. The site keeps its existing Vercel analytics and speed insights.
