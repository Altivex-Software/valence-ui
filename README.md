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

## Theming tables, tags, toasts, dialogs, dropdowns, tabs and feedback

Same rule: unset variables keep the default look.

| Component | Variables |
|---|---|
| `val-table` | `--val-table-bg`, `-radius`, `-border-color`, `-font-size`, `-header-bg`, `-header-color`, `-header-font-weight`, `-header-padding`, `-header-hover-bg`, `-header-hover-color`, `-cell-color`, `-cell-padding`, `-row-border-color`, `-row-hover-bg`, `-selected-bg`, `-selected-color`, `-selected-border-color`, `-sort-active-color`, `-empty-color` |
| `val-tag` | `--val-tag-radius`, `-padding`, `-gap`, `-font-size`, `-font-weight`, `-{severity}-bg`, `-{severity}-color` |
| `val-toast` | `--val-toast-bg`, `-radius`, `-shadow`, `-width`, `-padding`, `-accent-width`, `-summary-font-size`, `-detail-color`, `-detail-font-size`, `-{severity}-color` |
| `val-dialog` | `--val-dialog-bg`, `-radius`, `-mask-bg`, `-border-color`, `-color`, `-padding`, `-footer-padding`, `-title-color`, `-title-font-size`, `-title-font-weight` |
| `val-dropdown` | `--val-dropdown-bg`, `-radius`, `-border-color`, `-height`, `-height-sm`, `-height-lg`, `-color`, `-font-size`, `-focus-color`, `-panel-bg`, `-panel-radius`, `-panel-border-color`, `-item-color`, `-item-hover-bg`, `-item-hover-color`, `-item-selected-bg`, `-item-selected-color` |
| `val-alert` | `--val-alert-radius`, `-padding`, `-{severity}-color`, `-{severity}-bg`, `-{severity}-text`, `-filled-color`, `-close-hover-bg`, `-glass-bg`, `-glass-border-color` (severities: `success`, `info`, `warning`, `danger`) |
| `val-progress-bar` | `--val-progress-bar-height`, `-radius`, `-bg`, `-font-size`, `-label-color`, `-{severity}-color` |
| `val-progress-spinner` | `--val-progress-spinner-{severity}-color` |
| `val-skeleton` | `--val-skeleton-bg`, `-wave-color` |
| `val-tabs` | `--val-tabs-color`, `-border-color`, `-font-size`, `-font-weight`, `-padding`, `-gap`, `-indicator-height`, `-inactive-opacity` |

`val-dropdown` falls back to the `--val-input-*` variables, so setting the inputs also styles it.

## Theming the other form, data and layout components

Each variable is the prefix followed by one of the listed names.

| Component | Variables |
|---|---|
| `val-multi-select` | `--val-multi-select-`: `bg`, `border-color`, `disabled-bg`, `filled-bg`, `filled-hover-bg`, `label-color`, `muted-color`, `chip-bg`, `chip-color`, `chip-remove-hover-bg`, `panel-bg`, `panel-border-color`, `item-color`, `item-hover-bg`, `item-selected-bg`, `item-selected-color` |
| `val-autocomplete` | `--val-autocomplete-`: `bg`, `disabled-bg`, `border-color`, `filled-bg`, `filled-hover-bg`, `label-color`, `color`, `muted-color`, `button-bg`, `button-color`, `button-hover-bg`, `button-hover-color`, `panel-bg`, `panel-border-color`, `item-color`, `item-hover-bg` |
| `val-chips` | `--val-chips-`: `border-color`, `bg`, `disabled-bg`, `item-color`, `item-bg`, `item-border-color`, `item-hover-bg`, `muted-color`, `color` |
| `val-select-button` | `--val-select-button-`: `bg`, `border-color`, `color`, `hover-color`, `hover-bg`, `selected-color`, `active-bg` |
| `val-toggle-button` | `--val-toggle-button-`: `color`, `bg`, `border-color`, `hover-bg` |
| `val-otp` | `--val-otp-`: `border-color`, `bg`, `disabled-bg` |
| `val-input-mask` | `--val-input-mask-`: `bg`, `disabled-bg`, `border-color`, `filled-bg`, `filled-hover-bg`, `label-color`, `color`, `muted-color` |
| `val-file-upload` | `--val-file-upload-`: `border-color`, `bg`, `hover-bg`, `muted-color`, `color`, `item-bg`, `item-border-color`, `button-hover-bg` |
| `val-tree-table` | `--val-tree-table-`: `border-color`, `bg`, `header-bg`, `header-color`, `hover-bg`, `selected-bg`, `stripe-bg`, `color`, `muted-color`, `toggler-hover-bg` |
| `val-tree-select` | `--val-tree-select-`: `bg`, `border-color`, `disabled-bg`, `color`, `muted-color`, `panel-bg`, `panel-border-color`, `filter-bg`, `item-color`, `item-hover-bg`, `selected-bg`, `selected-color` |
| `val-splitter` | `--val-splitter-`: `border-color`, `bg`, `gutter-bg` |
| `val-toolbar` | `--val-toolbar-`: `bg`, `color`, `border-color` |
| `val-menubar` | `--val-menubar-`: `bg`, `border-color`, `item-color`, `item-hover-bg`, `item-hover-color`, `panel-bg`, `panel-border-color` |
| `val-sidebar` | `--val-sidebar-`: `bg`, `border-color`, `color`, `muted-color`, `hover-bg`, `hover-color` |
| `val-popover` | `--val-popover-`: `bg`, `border-color` |
| `val-confirm-popup` | `--val-confirm-popup-`: `bg`, `border-color`, `color` |
| `val-context-menu` | `--val-context-menu-`: `bg`, `border-color`, `color`, `hover-bg`, `hover-color`, `danger-hover-bg`, `danger-hover-color` |
| `val-badge` | `--val-badge-`: `overlay-border-color`, `primary-bg`, `secondary-bg`, `success-bg`, `success-color`, `warning-bg`, `warning-color`, `error-bg`, `error-color`, `info-bg`, `info-color`, `filled-bg`, `filled-color`, `outlined-color`, `outlined-border-color`, `flat-bg`, `flat-color` |
| `val-block-ui` | `--val-block-ui-`: `overlay-bg`, `message-color`, `message-bg`, `message-border-color` |
| `val-breadcrumb` | `--val-breadcrumb-`: `item-color`, `link-color`, `link-hover-color`, `text-color`, `text-current-color`, `separator-color` |
| `val-carousel` | `--val-carousel-`: `nav-bg`, `nav-color`, `nav-border-color`, `nav-hover-bg`, `nav-hover-color`, `nav-focus-visible-outline-color`, `indicator-bg`, `indicator-hover-bg`, `indicator-active-bg` |
| `val-date-picker` | `--val-date-picker-`: `trigger-color`, `panel-bg`, `panel-border-color`, `month-year-color`, `month-year-hover-bg`, `grid-item-hover-bg`, `grid-item-selected-bg`, `grid-item-selected-color`, `grid-item-other-color`, `nav-btn-color`, `nav-btn-hover-bg`, `weekday-color`, `day-hover-bg`, `day-other-month-color`, `day-today-color`, `day-selected-bg`, `day-selected-color`, `footer-border-color`, `text-button-color`, `text-button-hover-bg` |
| `val-dynamic-dialog` | `--val-dynamic-dialog-`: `header-icon-color`, `header-icon-hover-bg`, `header-icon-hover-color` |
| `val-galleria` | `--val-galleria-`: `bg`, `border-color`, `item-wrapper-bg`, `nav-bg`, `nav-color`, `nav-hover-bg`, `caption-color`, `caption-text-color`, `indicator-bg`, `indicator-hover-bg`, `indicator-active-bg`, `thumbnail-wrapper-bg`, `thumbnail-active-border-color`, `thumb-nav-color`, `thumb-nav-hover-bg`, `thumb-nav-hover-color`, `mask-bg`, `close-bg`, `close-color`, `close-hover-bg` |
| `val-image` | `--val-image-`: `bg`, `error-fallback-color`, `preview-mask-bg`, `preview-mask-color`, `preview-indicator-bg`, `preview-indicator-border-color`, `preview-indicator-color`, `lightbox-mask-bg`, `lightbox-toolbar-bg`, `lightbox-toolbar-border-color`, `zoom-pill-color`, `zoom-pill-border-color`, `action-btn-color`, `action-btn-hover-bg`, `action-btn-hover-color`, `action-btn-active-bg`, `action-btn-active-color`, `action-close-hover-bg`, `action-close-hover-color`, `skeleton-color`, `skeleton-highlight` |
| `val-switch` | `--val-switch-`: `bg`, `slider-bg`, `checked-bg`, `checked-primary-bg`, `checked-secondary-bg`, `checked-success-bg`, `checked-error-bg`, `checked-warn-bg`, `checked-info-bg` |
| `val-mega-menu` | `--val-mega-menu-`: `bg`, `border-color`, `color`, `item-color`, `item-hover-bg`, `item-hover-color`, `item-hover-icon-color`, `item-icon-color`, `submenu-icon-color`, `panel-bg`, `panel-border-color`, `category-header-color`, `category-header-border-color`, `sublink-color`, `sublink-hover-bg`, `sublink-hover-color`, `sublink-icon-color`, `sublink-label-color`, `sublink-desc-color` |
| `val-panel-menu` | `--val-panel-menu-`: `panel-border-color`, `panel-bg`, `panel-expanded-border-color`, `header-color`, `header-bg`, `header-hover-bg`, `header-hover-color`, `header-icon-color`, `toggler-color`, `content-border-color`, `content-bg`, `item-color`, `item-hover-bg`, `item-hover-color`, `item-hover-icon-color`, `item-active-bg`, `item-active-color`, `item-active-icon-color`, `item-icon-color`, `separator-bg` |
| `val-speed-dial` | `--val-speed-dial-`: `bg`, `color`, `hover-bg`, `primary-bg`, `success-bg`, `warning-bg`, `danger-bg`, `info-bg`, `orange-bg`, `icon-color`, `icon-stroke`, `action-bg`, `action-color`, `action-border-color`, `action-hover-bg`, `action-hover-color`, `action-hover-border-color`, `label-color`, `label-bg`, `label-border-color`, `label-hover-bg`, `label-hover-color`, `tooltip-bg`, `tooltip-color`, `mask-bg` |
| `val-stepper` | `--val-stepper-`: `active-icon-bg`, `active-icon-color`, `active-icon-border-color`, `active-label-color`, `completed-icon-bg`, `completed-icon-border-color`, `completed-icon-color`, `icon-border-color`, `icon-color`, `label-color`, `optional-color`, `line-bg`, `content-border-color`, `vertical-line-bg` |
| `val-timeline` | `--val-timeline-`: `event-opposite-color`, `event-marker-color`, `event-connector-bg`, `status-color`, `description-color`, `marker-bg` |
| `val-tooltip` | `--val-tooltip-`: `bg`, `color` |
| `val-tree` | `--val-tree-`: `bg`, `border-color`, `color`, `header-border-color`, `header-bg`, `filter-icon-color`, `filter-input-border-color`, `filter-input-bg`, `filter-input-color`, `filter-input-focus-border-color`, `filter-input-placeholder-color`, `filter-clear-color`, `filter-clear-hover-bg`, `filter-clear-hover-color`, `line-bg`, `node-color`, `node-hover-bg`, `node-selected-bg`, `node-selected-color`, `node-selected-icon-color`, `toggler-color`, `toggler-hover-bg`, `toggler-hover-color`, `checkbox-border-color`, `checkbox-bg`, `checkbox-color`, `checkbox-hover-border-color`, `checkbox-checked-bg`, `checkbox-checked-border-color`, `checkbox-partial-bg`, `checkbox-partial-border-color`, `checkbox-indeterminate-bg`, `icon-color`, `empty-color` |
| `val-date-input` | `--val-date-input-`: `segment-focus-bg`, `segment-focus-color` |
| `val-knob` | `--val-knob-`: `center-fill`, `text-fill`, `label-color`, `value-color`, `range-color` |
| `val-password` | `--val-password-`: `toggle-color`, `toggle-hover-color` |
| `val-radio` | `--val-radio-`: `item-color`, `checked-border-color`, `circle-border-color`, `circle-bg`, `dot-bg` |
| `val-rating` | `--val-rating-`: `star-color`, `star-active-color` |
| `val-slider` | `--val-slider-`: `bg`, `thumb-bg`, `thumb-border-color`, `values-color`, `current-color` |
| `val-textarea` | `--val-textarea-`: `color`, `bg`, `border-color`, `placeholder-color`, `hover-border-color`, `focus-border-color`, `disabled-bg`, `disabled-color` |

`val-input`, `val-password` and `val-date-input` share class names, so they share the `--val-input-*` variables:
`label-color`, `required-color`, `placeholder-color`, `disabled-bg`, `disabled-color`, `error-border-color`,
`error-color`, `hint-color`, `float-label-color` and `fieldset-label-bg`, besides the ones in the inputs table.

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
and derives the neutral component colors
from them. Tinted colors (severities and selections) are redefined only by the dark theme; in light they keep their default. It never sets `--val-primary`.

To change a theme color, use the theme class (`:root.val-theme-dark { --val-bg-color: #101014; }`):
it outranks `html:root`, so colors set only in `html:root` do not reach a themed page.

Fully themed: inputs, form field, table, tag, toast, dialog, dropdown, tabs, card, checkbox, paginator, alert, progress bar, spinner, skeleton and the ones in the table above. The theme also sets the
shared surface and text variables, so other components follow it where they read them; colors they write by
hand stay as they are. Check each screen in dark before shipping it.

The utility class `.val-bg-light` reads `--val-bg-light`, which the dark theme sets so light text stays
readable on it. `.val-bg-white` stays white in every theme: it names a color, not a surface.

In your own styles, read a theme variable with the light value as fallback instead of writing the color:

```css
.panel {
  background: var(--val-surface-card, #ffffff);
  border: 1px solid var(--val-surface-border, #e2e8f0);
  color: var(--val-text-color, #1e293b);
}
```

Components with their own variables are listed above. The others follow the theme only partly; the
hand-written colors left per file are recorded in `scripts/color-baseline.json`. `npm run check:colors`
fails when a component gains a new one.

One change for applications that already override a semantic color: the hover of outline and ghost buttons
and the tint of outlined toasts now follow that color instead of the default tone.
