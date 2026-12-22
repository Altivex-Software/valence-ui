# ValenceUi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.0.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Theming buttons and inputs

Set these variables in one global stylesheet. Unset variables keep the default look. Use `html:root`
so your values outrank Valence's own `:root`.

```css
html:root {
  --val-primary: #6d3bff;

  --val-button-radius: 999px;
  --val-button-font-weight: 600;
  --val-input-radius: 12px;
  --val-input-height: 40px;
}
```

| Buttons | |
|---|---|
| Shape and text | `--val-button-radius`, `-border-width`, `-font-family`, `-font-weight`, `-gap`, `-disabled-opacity` |
| Per size (`sm`, `md`, `lg`) | `--val-button-height-{size}`, `-font-size-{size}`, `-padding-{size}` |
| Solid color | `--val-button-{color}-bg`, `-bg-hover`, `-color` |
| Outline | `--val-button-outline-{color}-border`, `-color`, `-bg`, `-bg-hover` |
| Ghost | `--val-button-ghost-{color}-color`, `-bg`, `-bg-hover` |

`{color}` is `primary`, `secondary`, `success`, `warning`, `danger` or `info`.

| Inputs (`val-input` and `val-form-field`) | |
|---|---|
| Box | `--val-input-radius`, `-bg`, `-border-color`, `-height`, `-padding` |
| Text | `--val-input-color`, `-font-size` |
| Focus | `--val-input-focus-color`, `--val-input-focus-ring` (`val-form-field`) |
| Label | `--val-input-label-color`, `-font-size`, `-font-weight` |

`val-input` also accepts `-height-{size}`, `-font-size-{size}` and `-padding-{size}`.
`val-form-field` only: `--val-input-border-color-hover`, `--val-input-placeholder-color`.

## Theming tables, tags, toasts, dialogs, dropdowns and tabs

Same rule: unset variables keep the default look.

| Component | Variables |
|---|---|
| `val-table` | `--val-table-bg`, `-radius`, `-border-color`, `-font-size`, `-header-bg`, `-header-color`, `-header-font-weight`, `-header-padding`, `-header-hover-bg`, `-header-hover-color`, `-cell-color`, `-cell-padding`, `-row-border-color`, `-row-hover-bg`, `-selected-bg`, `-selected-color`, `-selected-border-color`, `-sort-active-color`, `-empty-color` |
| `val-tag` | `--val-tag-radius`, `-padding`, `-gap`, `-font-size`, `-font-weight`, `-{severity}-bg`, `-{severity}-color` |
| `val-toast` | `--val-toast-bg`, `-radius`, `-shadow`, `-width`, `-padding`, `-accent-width`, `-summary-font-size`, `-detail-color`, `-detail-font-size`, `-{severity}-color` |
| `val-dialog` | `--val-dialog-bg`, `-radius`, `-mask-bg`, `-border-color`, `-color`, `-padding`, `-footer-padding`, `-title-color`, `-title-font-size`, `-title-font-weight` |
| `val-dropdown` | `--val-dropdown-bg`, `-radius`, `-border-color`, `-height`, `-height-sm`, `-height-lg`, `-color`, `-font-size`, `-focus-color`, `-panel-bg`, `-panel-radius`, `-panel-border-color`, `-item-color`, `-item-hover-bg`, `-item-hover-color`, `-item-selected-bg`, `-item-selected-color` |
| `val-tabs` | `--val-tabs-color`, `-border-color`, `-font-size`, `-font-weight`, `-padding`, `-gap`, `-indicator-height`, `-inactive-opacity` |

`val-dropdown` falls back to the `--val-input-*` variables, so setting the inputs also styles it.

## Light and dark themes

Load the themes once, then pick one with a class on `<html>` or with `ValenceConfigService`.

```json
"styles": [
  "node_modules/valence-ui/themes/val/light.scss",
  "node_modules/valence-ui/themes/val/dark.scss",
  "src/styles.css"
]
```

```ts
config.updateConfig({ theme: 'dark' });
```

A theme sets a few base colors (`--val-bg-color`, `--val-readonly-bg`, `--val-text-color`, `--val-text-hint`,
`--val-text-muted`, `--val-placeholder-color`, `--val-border-color`, `--val-disabled-bg`, `--val-disabled-text`)
and derives every component color from them. It never sets `--val-primary`.

To change a theme color, use the theme class (`:root.val-theme-dark { --val-bg-color: #101014; }`):
it outranks `html:root`, so colors set only in `html:root` do not reach a themed page.

Fully themed: inputs, form field, table, tag, toast, dialog, dropdown, tabs, card, checkbox and paginator. The theme also sets the
shared surface and text variables, so other components follow it where they read them; colors they write by
hand stay as they are. Check each screen in dark before shipping it.

One change for applications that already override a semantic color: the hover of outline and ghost buttons
and the tint of outlined toasts now follow that color instead of the default tone.
