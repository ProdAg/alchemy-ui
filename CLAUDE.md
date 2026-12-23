# Alchemy UI

The design system of the alchemy-2 interface: its colours, type, spacing, radii, elevation and components, taken from `alchemy-2/app/tokens.css` and `app/globals.css`.

- `tokens.css`: CSS variables only. The one place values live. Import it into alchemy-2 (Create / import a local folder) to edit them there.
- `app.css`: the whole alchemy-2 interface stylesheet (every class), with its values replaced by the tokens. Storybook loads this one.
- `components.css`: the shared component classes (button, badge, field, select, row, tab, card, menu, notice, modal, toast, drawer), built only from the tokens.
- `index.html`: open in a browser to see every token and component.

Not yet done: alchemy-2 itself still uses its own `tokens.css` (it does not read this folder), and its `globals.css` has hard-coded values (for example 12.5px, `#fbeae6`) that this system names as tokens. Keep the two in step by hand until alchemy-2 imports this one.

Also here: `src/components/<Name>/` (a React component, its CSS and stories, using the same rules as `components.css`) and `icons/` (the SVG icons the alchemy-2 interface uses, from Lucide).

Storybook: `npm run storybook` (port 6006), config in `.storybook/`. It loads `tokens.css` and `components.css` for every story.

`src/components/` now covers the app's parts (header, sidebar, menu, chat, change and code cards, tokens, modal, drawer, import screen, whole-app shell) as well as the basic controls. Components use the app's own class names, so the markup matches the app's.

Not covered: the app's panels that depend on live data (Preview and Build tabs, the Component builder, Style editor) are in `app.css` but have no component yet.

Registry: `npm run registry:build` writes `public/r/` (shadcn-style `registry.json` and one JSON per item with its files). `vercel.json` makes Vercel run it on every push, so a push to GitHub publishes the registry. The demo page is `~/projects/alchemy-ui-demo`. Publishing is meant to become a per-system choice in alchemy-2 (registry now, npm later).
