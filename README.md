# EcommerceApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.14.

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

## Component Variation Strategy

### The goal

Most components in this design system look slightly different in different places — a
button can be primary, outlined, or success; large or small; rounded or square. Instead
of building a separate component for each look, we build **one component** that can take
on any of its approved looks.

The rule we follow across the whole project is simple:

> **To change how a component looks or behaves, you only change its inputs. You never
> open the component and edit its code.**

This keeps the library predictable. Once someone learns the pattern on one component,
they understand every component — and adding a new component means following the same
recipe, not inventing a new approach.

### How it works, in plain terms

- Each "thing that can change" about a component (its style, its size, its state) is
  exposed as an **input** — a setting the page can pass in.
- Each input only accepts a **fixed list of allowed values** (for example, a button's
  style can only be `primary`, `outlined`, or `success`). If someone types a value that
  isn't allowed, the code won't compile — so mistakes are caught early.
- On/off options (like "rounded" or "disabled") are simple **true/false** inputs.
- Every component pulls its colors, fonts, and spacing from the shared **design tokens**
  (defined in `tailwind.config.js`), so nothing is hardcoded and everything stays
  consistent with the Figma design.

### What this looks like when using a component

```html
<!-- A large, rounded, green "Buy Now" button — created purely by setting inputs -->
<app-button variant="success" size="lg" [rounded]="true" label="Buy Now" />
```

To get a different button, you change `variant`, `size`, or `rounded` — nothing else.

### Where the pattern is applied

The same input-driven approach is used for every element built in Week 1:

| Component | What you can change via inputs |
|---|---|
| **Button** | style, size, rounded, disabled, icons |
| **Badge** | style, size, dot indicator |
| **Input** | state (normal/error/etc.), type, disabled |
| **Heading** | heading level, color, uppercase |
| **Image** | fit, aspect ratio, corner radius, loading (lazy/eager) |
| **Hero** | which slide layouts to show, auto-play speed, image loading |

### Recipe for adding a new component

Anyone extending the library should follow these five steps:

1. Look at the Figma design and list every way the component can vary.
2. Turn each of those into an input with a fixed list of allowed values (or a true/false
   switch for simple on/off options).
3. Give each input a sensible default so the component looks right out of the box.
4. Use the shared design tokens for all colors, fonts, and spacing — never hardcode them.
5. Add one Storybook story for each variation so reviewers can see them all at a glance.

Following this recipe, a new component will behave exactly like the existing ones, and a
reviewer can understand and use it without having to ask any questions.

## Architecture and Conventions

This section documents the decisions that shape how the project is built. Read it before
adding a new component, changing the header behaviour, or editing the design tokens.

---

### Design tokens

All colors, font sizes, spacing, and animation values live in `tailwind.config.js` under
`theme.extend`. Nothing is hardcoded in component files.

Key things to know:

- **Primary blue** is `#23A6F0` (`text-primary`, `bg-primary`). Hover and active shades are
  `primary-dark` and `primary-darker`.
- **Text hierarchy** uses `text-title` (`#252B42`) for headings and `text-muted` (`#737373`)
  for body copy.
- **`heading-md` has `fontWeight: 400`** in the token definition. This means `font-bold`
  on its own will not make it bold — you must add `md:font-bold` explicitly when bold is
  required alongside a responsive font-size change.
- **Surface colours**: `surface-dark` (`#23262F`) is used for the announcement bar and dark
  mobile nav. `surface-secondary` (`#F6F6F6`) is the default mobile nav and subtle panels.
- **Slide gradient colours** (`slide-gradient-from/via/to`) approximate the Figma blue
  gradient after a 50% black overlay is applied.

---

### Hero carousel

The carousel in `HeroComponent` supports seven distinct slide layouts. Each layout is
selected automatically based on which fields are present in the `HeroSlide` data object —
there is no separate `layout` field.

| Layout | Trigger condition | Used by slides |
|---|---|---|
| Full-cover, left-aligned text | `imageUrl` set, `centered` and `smallText` both false | 1 |
| Full-cover, centered text + overlay | `imageUrl` set, `centered: true` | 3, 4 |
| Full-cover, small typography + overlay | `imageUrl` set, `smallText: true` | 7 |
| Gradient card, dark text | `bgGradient` set | 2 |
| White bg, flanking models | `leftModelUrl` and `rightModelUrl` set | 6 |
| Category cards grid | `categoryCards` set | 5 |
| Blue gradient, product image + feature cards | `productImageUrl` set, no `imageUrl` | 8 |
| Full-cover bg + right scene image | `productImageUrl` and `imageUrl` both set | 10 |
| Split-screen, left photo + right model | `splitLeftUrl` and `splitRightUrl` set | 9 |

The `theme` field (`'light'` or `'dark'`) controls whether text and CTA use white or dark
colours. The `ctaVariant` field controls the CTA button colour (`'success'` = green,
`'primary'` = blue).

Image loading is optimised: slide 0 always loads eagerly (it is the LCP element). All other
slides default to lazy loading and are preloaded one slide ahead as the carousel advances.

---

### Per-slide header behaviour

The header reacts to carousel navigation via three signals in `AppComponent`:

| Signal | Set to `true` when | Effect |
|---|---|---|
| `headerTransparent` | slide 7 or 8 | Header has no background; overlaps the hero |
| `mobileNavDark` | slide 7 only | Mobile nav gets a dark navy background |
| `showMemberCta` | slide 8 only | Desktop right side shows Login link + "Become a member" button |

These are passed as `@Input()` bindings on `<app-header>`. The header never reads slide IDs
directly — it only reacts to the three boolean inputs.

On mobile, `isTransparent` alone is not enough to determine the nav colour. A transparent
header on slide 7 should be dark; on slide 8 it should be light. The `mobileNavDark` input
handles this distinction. The SCSS class `.mobile-nav-dark` is applied conditionally and
overrides the light surface fallback inside the `@media (max-width: 767px)` block.

---

### Header SCSS structure

The header stylesheet uses SCSS `%placeholder` selectors to share base styles between
paired dark/light variants without duplicating utility class lists.

| Placeholder | Used by |
|---|---|
| `%nav-link-base` | `.nav-link` and `.nav-link-light` |
| `%icon-btn-base` | `.icon-btn` and `.icon-btn-light` |
| `%header-login-base` | `.header-login-dark` and `.header-login-light` |

Add new paired variants by extending the relevant placeholder. Do not duplicate the
`transition`, `focus-visible`, and `rounded` utilities — they live in the placeholder.

---

### Comment policy

Code comments in this project follow one rule: **only write a comment when the _why_ is
non-obvious**. Specifically:

- No Figma node IDs or design file references in source code.
- No comments that restate what the code already says (e.g. `// loop through items` above
  a `@for` loop).
- No pixel dimensions that duplicate values already in inline styles or Tailwind classes.
- Short section markers (`<!-- Mobile menu -->`, `// Navigation arrows`) are fine in long
  files to aid navigation.
- Explain hidden constraints, override reasons, and non-obvious behaviour (e.g. why a
  leading override is needed on `h4` and `h6`, or why the arrow `top` uses `calc(50% + 98px)`
  on transparent-header slides).

---

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
