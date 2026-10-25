<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Routing
- Subpages must be flat route files (e.g. `projects_.agrismart.tsx`), never dot-nested under a full page route (`projects.agrismart.tsx`): the parent page doesn't render `<Outlet />`, so a dot-nested child silently renders the parent page instead.
