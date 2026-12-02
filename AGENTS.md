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

## Portfolio
- Content comes only from the user's CV; never invent experience or claims. Why: user requirement.
- Obsidian Luxury theme (matte black, charcoal, champagne gold, ivory; Playfair Display + Inter), tokens in src/styles.css. Why: user-chosen design.
- Use explicit single-column mobile grids with shrinkable children and wrapping navigation; this prevents intrinsic text widths from clipping the portfolio on phones.
- Keep the same semantic palette in both color modes and respect reduced-motion preferences; this preserves the chosen visual identity and accessible interactions.

- Keep portfolio sections in separate leaf routes with page-specific metadata; share navigation and footer around the root Outlet so every page stays navigable.
- Use the shared editorial section to expand details across available desktop height and width, with natural-height mobile layouts; this avoids tiny content islands while preserving readable scrolling on phones.

- Load Three.js and its environment inside the sculptural component effect; read scene colors from CSS tokens and dispose GPU resources on unmount to keep SSR safe and page transitions lightweight.
- Construct shared 3D lettering from bundled extruded paths rather than externally fetched fonts; this keeps the monogram available on every page without runtime asset requests.

- Keep the visitor design advisor as a public, validated server function that consumes AI Gateway streaming to completion and returns schema-checked suggestions without mutating portfolio content; this allows visitors to explore concepts without exposing credentials or changing the site.
- Render generated palette values only as validated runtime CSS tokens; this allows personalized swatches without injecting model-provided styling or markup.
