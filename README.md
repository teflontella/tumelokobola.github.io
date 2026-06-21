# Tumelo Kobola — Portfolio
## File Structure

```
/
├── index.html        ← Main page (all sections)
├── style.css         ← Centralized stylesheet (single source of truth)
├── main.js           ← All JavaScript behaviour
└── img/              ← Your image assets (unchanged)
    ├── Tumelo Kobola.png
    ├── mitjie_mogoale/
    ├── brew/
    ├── gdg pretoria/
    └── molawa/
```

## What Changed

### Layout Restructure
- **Stats appear before About** — the `#stats-banner` strip sits between the marquee and the About section, giving visitors key numbers at a glance before reading your bio.
- Contact section is now **form-free** — replaced with direct contact cards (email, LinkedIn, Behance, Instagram) and a pulsing "Available for projects" badge.

### Enhanced Project Cards
- Hovering a card now reveals **role**, **short description**, **tools used**, and **project metrics** (deliverables count, event count, etc.) — all layered into the overlay with staggered fade-in transitions.
- A subtle "View Details →" hint appears in the corner on hover.

### New Interactive Features
- **Animated stat counters** — numbers count up when they scroll into view.
- **Contact cards** with lift-on-hover effect and animated fill transition.
- **Process items** now have a left-to-right rust underline on hover.
- **Nav mix-blend-mode** adapts when you scroll past the hero.

### Code Quality
- Single `style.css` — all styles in one file using CSS custom properties.
- Single `main.js` — all scripts separated from HTML, each feature in its own IIFE.
- `openModal()`, `closeModal()`, `toggleProject()` remain globally accessible as before.
- Keyboard navigation preserved throughout.

## Customisation Tips
- Update `--rust`, `--blue`, `--pearl` etc. in `:root` to retheme the whole site instantly.
- Stats in `#stats-banner` are editable in `index.html` — just change the number and label text.
- To add a 7th project card: copy any `.project-card` block and add a new modal with matching ID.
