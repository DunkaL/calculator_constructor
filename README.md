# Calculator Constructor

A learning project: a calculator you can assemble from ready-made blocks.

## Features

- **Runtime** — a working calculator: number input, four arithmetic operations (`/`, `x`, `-`, `+`), and result calculation.
- **Constructor** — build mode: a block palette (Display, Operations, DigitalBlock, Equality) and a canvas where blocks can be dragged.
- Switching between modes via the toggle in the top-right corner.

The calculator mode is fully functional right now. Drag-and-drop for the constructor is still a work in progress: the canvas only shows a hint for now.

## Tech stack

- React 18 + TypeScript
- Redux Toolkit / React-Redux
- react-dnd (drag-and-drop)
- SCSS modules, classnames
- Create React App (`react-scripts`)

## Project structure

```
src/
├── app/
│   ├── hooks.ts              — typed useAppDispatch / useAppSelector
│   ├── types.ts              — shared types
│   └── redux/
│       ├── store.ts          — store configuration
│       └── slise/
│           ├── calculatorSlice.ts           — calculation logic
│           └── calculatorConstructorSlice.ts — palette and canvas (not wired to the store yet)
├── features/
│   ├── App.tsx               — Runtime / Constructor switch
│   ├── components/
│   │   ├── Calculator/       — Display, Operations, DigitalBlock, Equality
│   │   └── Constructor/      — Palette, Canvas
│   └── elements/             — Button, Toggle
└── index.tsx                 — entry point
```

## Getting started

Requires Node.js (tested on 22.16.0) and yarn.
