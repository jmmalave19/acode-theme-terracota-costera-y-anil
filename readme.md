# Terracota Costera y Añil

> Inspired by sun-bleached Mediterranean sandstone and deep coastal cobalt waters, this light theme features a right-aligned frosted glass sidebar and rounded pill tabs. It incorporates tabler icons, a tactile panel toggle button, and a cohesive warm palette.

| Attribute | Value |
| --- | --- |
| **Author** | Independent Creator |
| **Mode** | Light |
| **Accent** | `#1e40af` (Balanced blue) |
| **Tabs Style** | Pill (38px) |
| **Sidebar** | Translucent glass · Right |
| **Icons** | Tabler Icons |

---

## Visual Preview

```text
┌─────────────────────────────────────────────────────────┐
│ Acode - Terracota Costera y Añil                    [=] │
├──────────────────────────────────┼──────────────────────┤
│ * main.ts (pill)                 │ SIDEBAR (glass)      │
│ 1  const accent = "#1e40af";     │ > src/ [Tabler Ico.. │
│ 2  const token = "#c2410c";      │   ├─ theme.ts        │
│ 3  return render("Light");       │   └─ terminal.ts     │
│ $_ xterm  bg:#fbf8f5             │ pos:right | 232px    │
├──────────────────────────────────┴──────────────────────┤
│ Quick Tools (36px): Tab  { }  ( )  ;  =  /              │
└─────────────────────────────────────────────────────────┘
```

| Surface Property | Visual Level | Spec |
| --- | --- | --- |
| **Sidebar Opacity** | `█████████░ 85%` | 85% fill |
| **Sidebar Blur** | `█████░░░░░ 53%` | 16px backdrop |
| **Dialogs Opacity** | `██████████ 95%` | 12px radius |

---

## Color Palette

| Role | Hex | Tone |
| --- | --- | --- |
| Accent | `#1e40af` | Balanced blue |
| Header Background | `#fbf8f5` | Off-white |
| Tabs Bar Background | `#f4ede4` | Light neutral |
| Active Tab | `#fbf8f5` | Off-white |
| Sidebar Background | `#fbf8f5` | Off-white |
| Editor Canvas | `#fbf8f5` | Off-white |
| Editor Text | `#2c2825` | Dark gray |
| Active Line | `#f4ede4` | Light neutral |
| Keywords | `#c2410c` | Vibrant orange |
| Strings | `#047857` | Dark teal |
| Functions | `#1e40af` | Balanced blue |
| Numbers | `#b45309` | Vibrant orange |
| Variables | `#2c2825` | Dark gray |
| Operators | `#4b5563` | Muted blue |
| Types | `#7c3aed` | Vibrant violet |
| Comments | `#8c8279` | Soft orange |

```ts
// Terracota Costera y Añil — active theme configuration
const theme = {
  mode: 'light',
  accent: '#1e40af',
  sidebar: 'glass', // right, 232px
  tabs: 'pill', // 38px
  icons: 'Tabler Icons',
};
```

---

## Header & Sidebar Toggle

- **Header height:** 46px
- **Icon:** Panel drawer icon
- **Geometry:** 34px rounded button (16px icon)
- **Border:** 2px solid
- **Open state motion:** 0° rotation, 0.92x scale
- **Button shadow:** Enabled
- **Backdrop blur:** 14px

## Active Files Bar

- **Style:** Pill
- **Dimensions:** 38px height · 12px text · 12px padding
- **File icons:** Visible
- **Close button:** Visible

## Sidebar Panel

- **Layout:** Translucent glass (Right, Centered floating)
- **Dimensions:** 232px width · 12px corner radius
- **Translucency:** 85% opacity · 16px blur
- **Animation:** `swing-door` (300ms)
- **Overlay:** `blur`
- **Icon pack:** Tabler Icons (Semantic, 16px)
- **Tree guide lines:** Hidden
- **Border:** 1px solid

## Editor & Syntax

- **Typography:** 13px font size · 1.5 line height
- **Syntax rendering:** Clean flat tokens (no glow)

## Terminal

- **Surface:** `#fbf8f5` background · `#2c2825` text · `#1e40af` cursor · `#dbeafe` selection

| ANSI Slot | Normal | Bright |
| --- | --- | --- |
| Black | `#3d3936` | `#8c8279` |
| Red | `#dc2626` | `#bf2427` |
| Green | `#047857` | `#066a51` |
| Yellow | `#b45309` | `#9d4b0e` |
| Blue | `#c2410c` | `#a93b10` |
| Magenta | `#1e40af` | `#1c3a9c` |
| Cyan | `#1e40af` | `#1c3a9c` |
| White | `#dad7d4` | `#25221f` |

## Quick Tools Bar

- **Status:** Visible
- **Height:** 36px

## Dialogs & Elevation

- **Dialogs:** 12px corner radius · overlay `dark`
- **Dialog border:** 1px solid
- **Dialog translucency:** 95% opacity · 12px blur
- **Elevation:** `soft` shadow applied to sidebar, dialogs
