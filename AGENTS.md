<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Invitation architecture
- Keep all wedding content and media references in `src/lib/wedding-config.ts` so names, dates and links remain consistent across the invitation.
- Render the invitation at `/` using TanStack Start; use hash links only for this explicitly requested long-scroll invitation.
- Keep date arithmetic and outbound link creation in browser-safe pure helpers with tests to prevent time-zone and sharing regressions.
- Music autoplays (with a floating vinyl play/pause pill): try on load, then start on the envelope tap or first touch, since browsers block audio until a gesture; keep scratch interactions in a pointer-enabled canvas with an accessible reveal alternative.
- Embed only a verified venue destination, preserve the official shared link for both map actions, and provide an exact-link fallback instead of a fabricated map.
- Share preview: `public/og-image.jpg` is a 1200x630 crop of the page's garden photo; og:image uses its absolute URL because relative URLs fail in WhatsApp.

- The music file lives in `public/wedding-song.mp3`, not a Lovable asset pointer, because the site is also deployed on Vercel where `/__l5e/` asset URLs 404.
