# VectorShift Frontend Technical Assessment — Implementation Plan

Stack: **React (JavaScript)** + **ReactFlow** + **Material UI (MUI v5)** frontend, **FastAPI** backend. This plan covers **all requirements** in `task.md` (Parts 1–4), organized phase-by-phase for fast implementation.

## Guiding decisions (optimize for speed + quality)

- **Config-driven nodes**: define node “schemas” (title, fields, handles, defaults) and render via shared building blocks. This solves Part 1 and makes Part 2 styling consistent.
- **MUI-first styling**: use `ThemeProvider`, `CssBaseline`, `sx`, and `GlobalStyles` (for ReactFlow classnames). Avoid scattered inline styles.
- **Single source of truth**: node edits update Zustand (`updateNodeField`) so the pipeline can be serialized cleanly (needed for submit/back-end work).

---

## Phase 0 — Baseline + Setup

**Goal:** app runs; foundational issues fixed; MUI ready.

- Frontend setup:
  - Install deps (in `frontend/`): `@mui/material @mui/icons-material @emotion/react @emotion/styled`
  - Add `frontend/src/theme.js` (dark mode recommended for pipeline UIs; rounded corners; consistent spacing).
  - Wrap app in `ThemeProvider` + `CssBaseline` (`frontend/src/index.js`).
- Quick fixes that unblock implementation:
  - `frontend/src/store.js`: initialize `nodeIDs: {}` (currently missing; drag/drop will crash on first node).
  - `frontend/src/ui.js`: fix `width: "100wv"` → `width: "100vw"` on the ReactFlow wrapper.

**Acceptance:**

- App starts, nodes can be dragged onto the canvas without runtime errors.

---

## Phase 1 — Part 1: Node Abstraction (shared base + registry)

**Goal:** eliminate duplicated node boilerplate; new nodes become “add a schema entry + (optional) custom body”.

### 1.1 Create a node registry (schemas + palette)

Add `frontend/src/nodes/registry.js` exporting:

- `NODE_DEFS`: keyed by `type` (e.g., `customInput`, `llm`, `customOutput`, `text`), each containing:
  - `type`, `label`, optional `icon` and `accentColor`
  - `handles`: `{ kind: "source"|"target", side: "left"|"right", idSuffix, topPct? }[]`
  - `fields`: `{ name, label, input: "text"|"select"|"multiline", options?, defaultValue? }[]`
  - `initialData(nodeId)`: returns default `data` (must include `nodeType: type` and defaults for fields)
- `NODE_PALETTE`: array used by the toolbar: `{ type, label, icon }[]`

### 1.2 Shared node UI building blocks (MUI)

Add:

- `frontend/src/nodes/NodeCard.js`
  - MUI `Paper` container with header (icon + title) and body slot.
  - Accept `accentColor` and ReactFlow `selected` to style focus/selection.
- `frontend/src/nodes/renderHandles.js`
  - Renders `Handle` components from schema with consistent size/color.
  - Computes `top` distribution when `topPct` isn’t provided.
- Optional (but speeds up forms): `frontend/src/nodes/NodeFields.js`
  - Renders schema fields using MUI `TextField` / `Select`.
  - On change, calls `useStore.getState().updateNodeField(nodeId, fieldName, value)`.

### 1.3 Generic node component / factory

Implement one of these approaches:

- **Recommended (fast):** `frontend/src/nodes/GenericNode.js`
  - Reads `data.nodeType` and renders using `NODE_DEFS[data.nodeType]`.
  - Supports a schema-only node (fields + handles) without per-node component files.
  - Allows an override hook: `def.renderBody?.({ id, data })` for special nodes later.

### 1.4 Wire registry into ReactFlow + creation

Update:

- `frontend/src/ui.js`:
  - `nodeTypes`: map each node type to `GenericNode` (or generated components).
  - `getInitNodeData(nodeID, type)`: use `NODE_DEFS[type].initialData(nodeID)` to seed `data`.
- `frontend/src/toolbar.js`:
  - Render `NODE_PALETTE` instead of a hardcoded list.
- `frontend/src/draggableNode.js`:
  - Keep drag payload the same (`application/reactflow`), but switch UI to MUI (Phase 3).

**Acceptance:**

- Existing 4 nodes still work, but their UI is powered by the abstraction (shared card, shared fields, shared handles).

---

## Phase 2 — Part 1: Add 5 New Nodes (demonstrate abstraction)

**Goal:** show new nodes are trivial to implement under the new abstraction.

Add 5 new node types via schema entries + palette entries (suggested set):

1. `math`: inputs `a` and `b` (targets on left), op select (`+ - * /`), output (source right)
2. `merge`: two targets left (`in1`, `in2`), one source right (`out`)
3. `template`: multiline template field, one source right (`out`)
4. `httpRequest`: url + method select, one source right (`response`)
5. `delay`: ms numeric field, one target left (`in`), one source right (`out`)

Notes:

- These don’t need real execution logic; only UI + handles are required.
- Ensure handle ids are stable (use `idSuffix` like `in1`, `in2`, `out`, etc.).

**Acceptance:**

- Toolbar shows 9 node tiles; all can be dragged/connected; styles are consistent.

---

## Phase 3 — Part 2: Styling (Material UI)

**Goal:** cohesive, modern UI (app shell + palette + canvas + nodes + submit).

### 3.1 App shell layout

Update `frontend/src/App.js`:

- Use MUI layout primitives:
  - `AppBar` header (title: “Pipeline Builder”)
  - Left sidebar (`Paper` or responsive `Drawer`) for palette
  - Main canvas area (`flex: 1`, `minHeight: 0`) for ReactFlow
  - Submit area as a sticky footer or a right-side panel (always visible)

### 3.2 Palette tile styling

Update `frontend/src/draggableNode.js`:

- Replace the custom `div` with MUI `Card`/`Paper` + `CardActionArea`.
- Add icon + label, hover elevation, and drag cursor states.

Update `frontend/src/toolbar.js`:

- Use `Stack`/`Box` layout and section title (`Typography`).

### 3.3 ReactFlow theme alignment

Add `frontend/src/styles/reactflowGlobalStyles.js` using MUI `GlobalStyles`:

- Canvas background
- Node selection ring
- Handle size + hover glow
- Controls + minimap styling
- Edge stroke styling

Update `frontend/src/ui.js`:

- Wrap ReactFlow in a MUI `Paper` container with padding and rounded corners.

**Acceptance:**

- UI looks unified; nodes/handles/controls are readable and consistent with the theme.

---

## Phase 4 — Part 3: Text Node Logic (resizable + variable handles)

**Goal:** Text node auto-resizes and creates left-side handles for `{{variables}}`.

### 4.1 Resizable node

In the Text node implementation (either schema override or dedicated component):

- Use a multiline input (`TextField multiline`) and measure content:
  - Height: read textarea `scrollHeight` and set container height (with min/max bounds).
  - Width: either compute from longest line (simple heuristic) or expand up to a max width.
- Call `useUpdateNodeInternals(id)` after size changes so ReactFlow recalculates edges/handles.
- Persist text via `updateNodeField(id, "text", value)` (so submit includes it).

### 4.2 Variable handles

- Parse `{{ ... }}` tokens from the current text.
- Validate each token as a JS identifier: `^[A-Za-z_$][A-Za-z0-9_$]*$`
- Deduplicate (keep stable first-seen order).
- Render a target handle for each variable on the **left**:
  - Handle id: `${id}-var-${varName}`
  - Distribute `top` positions evenly: `(i + 1) / (n + 1) * 100%`
- Keep the output handle on the right.

**Acceptance:**

- Text node grows as the user types.
- Typing `Hello {{name}}` creates a left handle; adding `{{age}}` adds another; invalid tokens don’t create handles.

---

## Phase 5 — Part 4: Backend Integration (counts + DAG + alert)

**Goal:** submit sends pipeline; backend returns counts + DAG boolean; frontend displays results.

### 5.1 Backend: implement `/pipelines/parse`

Update `backend/main.py`:

- Add CORS middleware (allow `http://localhost:3000` for dev).
- Change endpoint to `POST /pipelines/parse` accepting JSON `{ nodes: [...], edges: [...] }` (Pydantic model).
- Compute:
  - `num_nodes = len(nodes)`
  - `num_edges = len(edges)`
  - `is_dag` using Kahn’s algorithm (directed edges `source -> target`)
    - Build adjacency + in-degree for all node ids
    - Process zero in-degree queue
    - DAG if processed == num_nodes
- Return exactly: `{ "num_nodes": int, "num_edges": int, "is_dag": bool }`

### 5.2 Frontend: submit + user-friendly alert

Update `frontend/src/submit.js`:

- Read `nodes` and `edges` from Zustand.
- On click, `fetch("http://127.0.0.1:8000/pipelines/parse", { method: "POST", headers, body })`.
- Display results using **MUI `Snackbar` + `Alert`** (preferred over `window.alert`):
  - Message example: “Nodes: 6 • Edges: 7 • DAG: Yes/No”
- Add loading/disabled state and basic error snackbar for failed requests.

**Acceptance:**

- Clicking Submit shows correct counts and DAG result for the current canvas.

---

## Phase 6 — Fast Manual QA Checklist

- Drag/drop each node type; connect edges; zoom/pan; select nodes.
- Edit node fields (ensure store updates, not just local state).
- Text node:
  - auto-resizes on long/multiline text
  - handles appear/disappear with `{{vars}}`
- Submit:
  - empty canvas returns `0/0` and DAG `true`
  - create a cycle to verify DAG `false`
  - backend-down case shows a friendly error snackbar
