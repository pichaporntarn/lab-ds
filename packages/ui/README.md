# @tarnpcp/lab-ds

React + TypeScript design system based on [shadcn/ui](https://ui.shadcn.com), [Base UI](https://base-ui.com) and Tailwind CSS v4. It ships compiled: you install the package and import components, with one prebuilt stylesheet. It works in Next.js App Router, including Server Components.

> Previously published as `@tarnpcp/ui`. If you installed that, switch to `@tarnpcp/lab-ds`: the components, exports and stylesheet are the same.

## Install

```bash
pnpm add @tarnpcp/lab-ds
```

```bash
npm install @tarnpcp/lab-ds
```

Peer dependencies: `react` and `react-dom` 18 or 19. Your app doesn't need Tailwind CSS installed.

## Stylesheet setup

Import the stylesheet **once**, at the root of your app. Components get all their styles from it; component modules import no CSS.

Next.js App Router (`app/layout.tsx`):

```tsx
import "@tarnpcp/lab-ds/styles.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

Vite or another React setup (`src/main.tsx`):

```tsx
import "@tarnpcp/lab-ds/styles.css";
```

`styles.css` contains Tailwind's base reset (preflight), the design tokens, and the component styles. Component rules sit in `@layer components`, so utility classes you pass through `className` override them.

## Example

```tsx
"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@tarnpcp/lab-ds";

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Changes are saved when you click Save.</DialogDescription>
        </DialogHeader>
        <Label htmlFor="name">Name</Label>
        <Input id="name" defaultValue="Tarn" />
        <DialogFooter>
          <Button type="submit">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

Interactive components already carry `"use client"`, so you can render them straight from a Server Component. You only need `"use client"` in your own file when it uses hooks or event handlers, as above.

Base UI composes with the `render` prop: `<DialogTrigger render={<Button variant="outline" />}>` renders the trigger as a library `Button`.

## Components

| Component      | Exports                                                                                                                                                                        | Docs                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| Avatar         | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount`                                                                                    | `Avatar.md`         |
| Badge          | `Badge`                                                                                                                                                                        | `Badge.md`          |
| Button         | `Button`                                                                                                                                                                       | `Button.md`         |
| Checkbox       | `Checkbox`                                                                                                                                                                     | `Checkbox.md`       |
| Dialog         | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`, `DialogOverlay`\*, `DialogPortal`\*             | `Dialog.md`         |
| Input          | `Input`                                                                                                                                                                        | `Input.md`          |
| Label          | `Label`                                                                                                                                                                        | `Label.md`          |
| NavigationMenu | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuPositioner`\*             | `NavigationMenu.md` |
| ProductCard    | `ProductCard` (server-compatible, no `"use client"`)                                                                                                                           | `ProductCard.md`    |
| Progress       | `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`                                                                                             | `Progress.md`       |
| Select         | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`\*, `SelectScrollDownButton`\* | `Select.md`         |
| Switch         | `Switch`                                                                                                                                                                       | `Switch.md`         |

\* Already rendered by its parent (`DialogContent`, `NavigationMenu`, `SelectContent`). Don't add another one.

Also exported: the `cn()` class helper (`clsx` + `tailwind-merge`), and the types `AvatarProps`, `AvatarSize`, `BadgeProps`, `BadgeVariant`, `ButtonProps`, `ButtonSize`, `ButtonVariant`, `ProductCardProps`, `ProductCardSize`, `SwitchProps`, `SwitchSize`.

### Usage docs

Each component's usage guidelines (props, variants, do's and don'ts) ship with the package:

```
node_modules/@tarnpcp/lab-ds/dist/docs/<Component>.md
```

For example `node_modules/@tarnpcp/lab-ds/dist/docs/Button.md`. Point your editor or AI coding agent at that folder.

## Theming

Colors and radius are CSS variables using shadcn/ui's semantic names (`--primary`, `--background`, `--radius`, ...). Override them after importing the stylesheet:

```css
:root {
  --primary: oklch(0.55 0.2 260);
  --radius: 0.5rem;
}
```

Dark mode is enabled by a `.dark` class on an ancestor element (e.g. `<html class="dark">`).

### Fonts

The default fonts are **Inter** for body text and **Poppins** for headings, with **IBM Plex Sans Thai** for Thai text in both (Inter and Poppins have no Thai glyphs). Font files are not bundled: load them in your app and set `--font-sans`, `--font-heading`, `--font-thai` and `--font-geist-mono`, for example with `next/font`:

```tsx
import { Geist_Mono, IBM_Plex_Sans_Thai, Inter, Poppins } from "next/font/google";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const heading = Poppins({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-heading" });
const thai = IBM_Plex_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600"],
  variable: "--font-thai",
});
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

// <html className={`${sans.variable} ${heading.variable} ${thai.variable} ${mono.variable}`}>
```

## License

MIT

## Development

See [AGENTS.md](https://github.com/pichaporntarn/lab-ds/blob/main/AGENTS.md) in the repository for commands, architecture and conventions.
