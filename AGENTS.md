# AGENTS.md — veil.ui

**veil.ui** (published to npm as `veil-uikit`) is a lightweight React 18 + TypeScript UI component library built on
Tailwind CSS, with no CSS-in-JS and no runtime style generation.

---

## 👉 Read [`CLAUDE.md`](./CLAUDE.md) first

**All agent guidance for this repository lives in [`CLAUDE.md`](./CLAUDE.md).**
Open and read it before making any change here, regardless of which agent or CLI
you are.

Despite the name, that file is not Claude-specific — it is the canonical
engineering guide for *any* coding agent. It is named `CLAUDE.md` only because
Claude Code loads it automatically; this file exists so that agents which
auto-load `AGENTS.md` instead get routed to the same place.

`CLAUDE.md` covers:

- Project identity and the invariants every change must preserve
- Repo map and the two-file-per-component architecture
- Verified commands, the standard verification loop, and which scripts are broken
- The two-layer theming system and how the two token sources stay in sync
- Design-token rules — including a sharp trap around Tailwind opacity modifiers
- The playground / docs site data model and how to register a new component
- Testing conventions, accessibility bar, and code style
- Known issues and stale artifacts in the repo

---

## Sync contract

This file is intentionally a **pointer, not a copy**.

- Project knowledge goes in `CLAUDE.md`. Never duplicate it here — two copies
  drift, and a stale copy is worse than no copy.
- Update this file only if the pointer itself changes (e.g. the canonical guide
  is renamed or moved).
- If you are asked to "sync AGENTS.md", the correct action is to confirm this
  pointer still resolves — not to mirror content into it.
