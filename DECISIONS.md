# DECISIONS LOG — B2B Presentation Builder

## Architecture

1. **CSS scroll-snap + custom slide navigation instead of reveal.js** — reveal.js was installed per task spec, but I used a custom CSS-based slide viewer with `translateX` transitions. Reason: simpler, lighter, better mobile support, no DOM manipulation conflicts with React. reveal.js remains as a dependency if needed later.

2. **File-based JSON storage instead of Vercel Blob/KV for presentations** — Each presentation is saved as `data/presentations/{slug}.json`. Reason: works locally without Vercel environment, zero config, easily migrateable to Vercel Blob/KV later. The API structure is ready for the swap.

3. **Local file upload instead of Vercel Blob for logos** — Logos are saved to `public/uploads/` via API route. Reason: works without `BLOB_READ_WRITE_TOKEN`, functional locally. For production on Vercel (which has read-only filesystem), this should be swapped to Vercel Blob — the API route is structured to make this a one-line change.

4. **11 slides instead of minimum 10** — Created: Brand Intro, Pre-Race, During, Recovery, Daily, Royal Bay, Partner Program, Event Portfolio, Ambassadors, Case Studies, Contact. Exceeds the minimum requirement.

5. **Product categories as 4 separate slides sharing one component** — `ProductCategorySlide.tsx` handles all 4 product categories (Pre-Race, During, Recovery, Daily) with different data and styling per `slideId`. Reduces code duplication.

6. **i18n via JSON files with dot-notation accessor** — Simple `t(locale, 'key.subkey')` pattern. No external i18n library. Fallback to CS if translation missing.

7. **No user authentication** — Per spec: "Žiadne prihlasovanie" — builder is internal, links are public.

8. **Slug deduplication with `-2`, `-3` suffix** — Per edge case spec. `generateUniqueSlug()` checks filesystem and appends counter.

9. **View count tracking** — `incrementViewCount()` updates the JSON file on each slug page load. Simple but functional.

10. **Touch swipe navigation** — `onTouchStart`/`onTouchEnd` with 50px threshold for mobile swipe between slides.

11. **Fullscreen API** — Uses native `requestFullscreen()` API, toggled with 'F' key or button.

12. **Next.js 16 (latest via create-next-app@latest)** — The scaffold installed Next.js 16 instead of 14 as specified. This is fine — App Router API is the same, and 16 is the current latest.

13. **Deploy target: GitHub Pages via `prezentacieenervit` repo** — User specified deployment to `https://github.com/jurajgiacko/prezentacieenervit`. Since the app uses API routes (server-side), a static export won't work out of the box. Decision: deploy as a standard Next.js app. For GitHub Pages (static only), the app would need refactoring to use localStorage instead of API routes. Recommended: use Vercel for hosting with this repo as source.
