# Avatar

**Purpose:** Shows a person (or an account, team or brand) as a small round picture, with initials or an icon when there is no picture.

## When to use

- Next to a name, to help people recognise who something belongs to: comment authors, assignees, the signed-in user in a header.
- A row of people on one item, such as members of a project (use AvatarGroup).
- A small status dot on a person, such as online/offline (use AvatarBadge).

## When not to use

- **Product or content images:** use a plain `<img>` or ProductCard. Avatar crops to a circle and is at most 40px.
- **Counts or status that isn't tied to a person:** use Badge.
- **As the only way to identify someone** in a list where the name matters: show the name as text too.
- TODO: the library has no Tooltip yet, so there is no built-in way to show a name on hover for avatars in a group.

## Anatomy

| Part             | What it is                                                                                               |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| Avatar           | The round frame. Holds the size.                                                                         |
| AvatarImage      | The picture. Shown only once it has loaded.                                                              |
| AvatarFallback   | Initials or an icon, shown while the image loads or when it fails or is missing. **Always include one.** |
| AvatarBadge      | Optional dot in the bottom-right corner.                                                                 |
| AvatarGroup      | Wraps several Avatars into an overlapping row.                                                           |
| AvatarGroupCount | Optional last item in a group, such as "+3".                                                             |

## Props and variants

Avatar has no `variant` prop.

### `size` on Avatar (default: `default`)

| Size      | Box     | Fallback text | AvatarBadge                  |
| --------- | ------- | ------------- | ---------------------------- |
| `sm`      | 24×24px | 12px          | 8px dot; icons inside hidden |
| `default` | 32×32px | 14px          | 10px dot; icons 8px          |
| `lg`      | 40×40px | 14px          | 12px dot; icons 8px          |

### AvatarImage

Takes normal `<img>` props: `src` and `alt`. Give `alt` the person's name, unless the name is already shown as text right next to the avatar; then use `alt=""`.

### AvatarFallback

| Prop    | Default | What it does                                                                                                    |
| ------- | ------- | --------------------------------------------------------------------------------------------------------------- |
| `delay` | —       | Milliseconds to wait before showing the fallback. Use it so fast-loading images don't flash the initials first. |

TODO: team rule for initials (one or two letters, which name parts).

### AvatarGroup and AvatarGroupCount

Avatars in a group overlap by 8px and get a 2px ring in the page background color so each edge stays visible. AvatarGroupCount matches the size of the Avatars in the group (24, 32 or 40px) and holds text or an icon.

TODO: team rule for how many avatars to show before collapsing the rest into AvatarGroupCount.

## Tokens used

| Token                  | Where it's used                                                                |
| ---------------------- | ------------------------------------------------------------------------------ |
| `--border`             | Thin inner outline over the image, so light pictures don't blend into the page |
| `--muted`              | Fallback and group-count fill                                                  |
| `--muted-foreground`   | Fallback and group-count text                                                  |
| `--primary`            | AvatarBadge fill                                                               |
| `--primary-foreground` | Icon color inside AvatarBadge                                                  |
| `--background`         | Ring around AvatarBadge, grouped avatars and the group count                   |

All parts are full circles; they don't use `--radius`.

## Example

```tsx
<AvatarGroup>
  <Avatar>
    <AvatarImage src="/people/ploy.jpg" alt="Ploy" />
    <AvatarFallback>P</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarImage src="/people/kan.jpg" alt="Kan" />
    <AvatarFallback>K</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>
```
