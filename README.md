# HR Workflow Designer

This project is a React-based HR Workflow Designer module built using React Flow, Next.js, and Tailwind CSS. It allows HR administrators to visually create and simulate internal workflows such as onboarding, leave approvals, or document verifications.

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open the browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

   Live Project - https://hr-workflow-designer-brown.vercel.app/

## Architecture

- **Framework:** Next.js Server Components setup (App Router) primarily using Client Components for interactive React Flow capabilities.
- **Styling:** Tailwind CSS paired with a `cn` utility function (`clsx` and `tailwind-merge`) to maintain clean, scalable styling for dynamic component states.
- **Workflow State Management:** Logic isolated within a `useWorkflow` custom React hook, cleanly wrapping React Flow's native node, edge, and drag-and-drop mechanics.
- **Components Structure:**
  - `components/nodes/*`: Isolated custom UI node types (Start, Task, Approval, Automated, End) providing bespoke presentation based on individual node datasets.
  - `components/panel/*`: Highly modular configuration properties and sandbox execution logging panels allowing node inspection/editing independently from the main canvas view.
  - `components/slidebar/Sidebar`: Drag-and-drop tool palette mapping to standard Workflow node models.
- **API Mock Layer:** Served via Next.js Route Handlers (`app/api/*`) demonstrating graph logic processing. It emulates fetch requests for actions and performs server-side graph traversal for simulated execution logs.

## Design Decisions

1. **Custom Form Mapping Component:** Added a generalized reusable `KeyValueEditor` directly within the `ConfigPanel` mapping node forms natively to React Flow state updates, which elegantly handles arbitrary custom key-value settings.
2. **State Decoupling:** Decoupled layout structures by moving workflow and API functions into cleanly testable custom hooks (`useWorkflow.ts`, `useMockApi.ts`).
3. **Graph Integrity Checks:** Enhanced the backend mock algorithm performing Depth/Breadth verification simulating node validations like cyclic redundancy checks and empty branch tracing dynamically.

## What is Completed vs. What I would add with more time

### Completed
- Functional 5 Custom Node Types (Start, Task, Approval, Automated, End) integrating visually cohesive icons and styling.
- Extensible Configuration Forms dynamically parsing and rendering appropriate context properties (e.g. key-values for Task nodes or Action parameters matching returned API Mock actions).
- Advanced API simulation fetching automated processes list, and pushing JSON maps to emulate traversal step-by-step logs, cycles, and termination constraints.
- Fully working sandbox simulation interface rendering the backend's traversal logs.

### Additions With More Time
- **Export/Import Utilities:** A button implementation passing serialized node data into `.json` downloadable files, coupled with file-upload restorations.
- **Workflow Auto-Layout:** Combining the nodes map with libraries like *dagre.js* could immediately format workflows cleanly.
- **Validation Overlays:** Visual cues and boundary limits (e.g. red outlines or notification tooltips) for unconnected edges and unconfigured node validation fields directly within the canvas frame.
- **Persistent Backend DB Integration:** Converting the Mock Server layer into an integrated persistent Postgres/Prisma adapter matching real SaaS enterprise workflows architecture.
