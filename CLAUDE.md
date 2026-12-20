# Alchemy UI

The design system of the alchemy-2 interface: its colours, type, spacing, radii, elevation and components, taken from `alchemy-2/app/tokens.css` and `app/globals.css`.

- `tokens.css`: CSS variables only. The one place values live. Import it into alchemy-2 (Create / import a local folder) to edit them there.
- `components.css`: the shared component classes (button, badge, field, select, row, tab, card, menu, notice, modal, toast, drawer), built only from the tokens.
- `index.html`: open in a browser to see every token and component.

Not yet done: alchemy-2 itself still uses its own `tokens.css` (it does not read this folder), and its `globals.css` has hard-coded values (for example 12.5px, `#fbeae6`) that this system names as tokens. Keep the two in step by hand until alchemy-2 imports this one.

Also here: `src/components/<Name>/` (a React component, its CSS and stories, using the same rules as `components.css`) and `icons/` (the SVG icons the alchemy-2 interface uses, from Lucide).

Storybook: `npm run storybook` (port 6006), config in `.storybook/`. It loads `tokens.css` and `components.css` for every story.
