# Link Value: viva guide

This guide explains the project for a viva or demo. Read the **Demo script** and **Likely questions** sections the night before.

## 1. One-minute pitch

Link Value is a React single-page app for computer-science learning. Students browse curated resources by category, search and filter them, add their own, track progress (To Read → In Progress → Mastered), write notes per resource, and use a protected study space with a to-do list, a focus timer and a daily goal. Data is stored in the browser with `localStorage`. The project was built alongside a 90-week frontend syllabus, and each syllabus topic maps to code.

**Stack:** React 18, Vite, React Router 7, Redux Toolkit, Lucide icons, Jest and React Testing Library.

## 2. Run it

```
npm install
npm run dev        # http://localhost:3000 (includes a mock login API)
npm test           # 38 tests
npm run build      # production build into dist/
```

## 3. Walk through the code (in this order)

| Step | File | What to say |
| --- | --- | --- |
| 1 | `index.html`, `src/main.jsx` | The root element is mounted with `createRoot`. Providers wrap the app: API, Redux `Provider`, `BrowserRouter`, auth. |
| 2 | `src/App.jsx` | The route table. Shows nested routes, a dynamic param, a protected route, a catch-all, `lazy` and `Suspense`. |
| 3 | `src/store/appSlice.js` | Redux Toolkit slice. Reducers, `createSelector` for filtered resources and category counts. The persist middleware saves to `localStorage`. |
| 4 | `src/utils/storage.js` | Loads saved resources, migrates older storage keys, and filters out the removed roadmap category. |
| 5 | `src/layouts/DashboardLayout.jsx` | Nested layout route. The child renders in `<Outlet />`. |
| 6 | `src/pages/DashboardPage.jsx` | Reads `:categorySlug` with `useParams`, syncs it into Redux with `useEffect`, and uses `useCallback` for stable handlers. |
| 7 | `src/pages/ResourceDetail.jsx` | Dynamic route `:resourceId`. Notes use `useLocalStorage`, and `useRef` focuses the textarea. |
| 8 | `src/components/ResourceCard.jsx` | Presentational component wrapped in `React.memo`. |
| 9 | `src/components/ProtectedRoute.jsx`, `src/context/AuthContext.jsx` | Route guard. Auth state is in context and persisted with `useLocalStorage`. |
| 10 | `src/pages/StudyPage.jsx` and its components | To-do list (`useMemo`, `useCallback`, controlled input, `useRef`), focus timer (`useEffect` with cleanup and `useRef`), daily counter. |
| 11 | `src/components/ErrorBoundary.jsx` | Class component. Hooks cannot catch render errors. |
| 12 | `src/hooks/useLocalStorage.js` | The custom hook. Show that it works like `useState`. |
| 13 | `src/__tests__/` | Tests by layer: unit, integration, UI, routes. |

## 4. Syllabus to code

| Syllabus topic | Where it appears in the project |
| --- | --- |
| HTML5 semantics, accessibility | `<nav>`, `<main>`, `<section>`, `<aside>`, `<article>`. Labels linked with `htmlFor`, `aria-live`, `role="alert"`, `aria-invalid` on the forms. |
| CSS box model, Flexbox, Grid, responsive, media queries | `Dashboard.css` (grid), `App.css` and component CSS (flex, media queries), CSS variables in `index.css`. |
| JavaScript basics, arrays, objects, loops | `resources.map`, `.filter`, `.some` in selectors and components. |
| ES6+ features, modules | Arrow functions, destructuring, spread, `import`/`export`, optional chaining `?.` and nullish `??`. |
| Promises, async/await, Fetch | `AuthModal.jsx` (async submit), `ApiContext.jsx` (wraps `fetch`). |
| DOM manipulation and events | React handles the DOM. Events are `onClick`, `onChange`, `onSubmit`. Focus is set with `ref.current.focus()`. |
| Browser storage, JSON | `localStorage` with `JSON.parse` / `JSON.stringify` in `storage.js` and `useLocalStorage`. |
| Forms, controlled components | `AddResourceModal.jsx`, `AuthModal.jsx`, `StudyTodo.jsx`. Each input's `value` comes from state. |
| React basics, JSX, props, lists, conditional rendering | `ResourceCard`, `resources.map(...)` with `key`, `{count > 0 && ...}`. |
| `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` | See the table in section 6. |
| Custom hooks, lifting state, prop drilling | `useLocalStorage`. `AuthContext` avoids drilling login state through props. |
| React Router: nested, dynamic, protected routes, 404 | `App.jsx`, `DashboardLayout.jsx`, `ProtectedRoute.jsx`, `NotFound.jsx`. |
| Testing with Jest and RTL | `src/__tests__/`, `jest.config.cjs`, `babel.config.cjs`, `setupTests.js`. |
| Performance: memoization, lazy loading, code splitting | `React.memo` on `ResourceCard`. `React.lazy` for detail and study pages (separate build chunks). |
| Re-render understanding | Stable callbacks and memoized selectors keep cards from re-rendering. You can show this with React DevTools Profiler. |
| Environment variables, build, deployment | `.env.example`, `VITE_API_BASE_URL`, `vercel.json` and `public/_redirects` for SPA routing. |

## 5. Demo script (about 5 minutes)

1. Open `/`. Point out the hero and category cards, which are links.
2. Click **Core CS**. The URL becomes `/dashboard/category/core-cs`. Refresh the page. On the deployed site this works because of the rewrite in `vercel.json` or `_redirects`.
3. Type `hooks` in search. Click a tag to filter. Click a status pill to cycle it.
4. Click **Notes** on a card. This is `/dashboard/resource/:id`. Type a note, refresh, and show that it was saved.
5. Type `/dashboard/category/unknown` in the address bar. Show the 404 page.
6. Click **Log in**, then **Sign up**. Create an account, then log in. Show the **MY STUDY** link appear.
7. Open **My study**. Add a task, tick it, start the timer, press **+** on the daily counter.
8. Run `npm test` and show the passing suites.

## 6. Hooks used and why

| Hook | Where | Why it is used there |
| --- | --- | --- |
| `useState` | Forms, timer, auth mode | Local UI state that changes on input or click |
| `useEffect` | Navbar scroll listener, timer interval, category sync in `DashboardPage`, focus on the notes page | Side effects that need cleanup (listeners, intervals) or must sync with the URL |
| `useRef` | Notes textarea, task input, timer interval id | DOM access and values that must survive renders without causing one |
| `useMemo` | `remaining` count in `StudyTodo` | Derived value recalculated only when the task list changes |
| `useCallback` | Handlers in `DashboardPage`, `LandingPage`, `App`, `StudyTodo` | Stable function identity so memoized children do not re-render |
| `useLocalStorage` (custom) | Notes, tasks, daily counter, logged-in user | Reuses the same save and load logic across features |
| `useContext` / `useAuth` | Auth state | Avoids passing login state through many components |
| `useParams`, `useNavigate`, `useOutletContext` | Routes | Read the URL, navigate in code, pass data to nested routes |

## 7. Likely questions and answers

**Architecture**
- *Why Redux if you have hooks?* Resources and filters are shared by many pages and components. Redux Toolkit keeps one source of truth, and the selectors are memoized. Auth, notes and tasks are local to one feature, so they use context or the custom hook instead.
- *Why React Router instead of conditional rendering?* The URL represents the state. Users can bookmark, refresh and share pages, and the browser back button works.
- *What is a nested route?* A child route is rendered inside a parent layout's `<Outlet />`. Here, `/dashboard` is the layout, and the category and resource pages render inside it.
- *What does `:categorySlug` do?* It is a dynamic segment. `useParams` returns its value, and `categoryFromSlug` maps it to a category name or returns null for a 404.
- *How does the protected route work?* `ProtectedRoute` checks for a user from `AuthContext`. Without one, it renders a gate with a login button instead of its children.
- *Why `<Navigate>` and a `*` route?* Unknown URLs go to `/404`, so no page is blank.

**React**
- *What is the difference between state and props?* Props are passed in by a parent and are read-only. State belongs to a component and changes with `setState`.
- *Why do lists need `key`?* React uses keys to match items across renders. Keys should be stable IDs, not array indexes.
- *What does `React.memo` do?* It skips re-rendering a component when its props are shallowly equal. It only helps if the props are stable, which is why the callbacks use `useCallback`.
- *Why does `useEffect` return a function?* That is the cleanup. The timer uses it to clear `setInterval`, so there is no leak when the component unmounts or `running` changes.
- *What is the difference between `useMemo` and `useCallback`?* `useMemo` caches a value and `useCallback` caches a function. Both take a dependency list.
- *Why `useRef` for the interval id instead of state?* Changing a ref does not re-render. The id is only needed to clear the interval, not to draw anything.
- *Why is `ErrorBoundary` a class?* Only class components can implement `componentDidCatch` and `getDerivedStateFromError`. Hooks cannot catch errors from child renders.
- *What is `React.lazy`?* It loads a component's code only when it is first rendered. The bundler puts it in a separate file. `Suspense` shows a fallback while that happens.
- *Why does `StrictMode` run effects twice?* It helps find effects that lack cleanup, and only happens in development.

**State and storage**
- *Where is data stored?* In `localStorage`, under keys such as `linkvalue_resources_v5`, `linkvalue_notes`, `linkvalue_tasks`, `linkvalue_daily_goal` and `linkvalue_user`. Nothing is sent to a server.
- *What happens when the data format changes?* `storage.js` reads the newest key and falls back to older ones. It filters removed categories while preserving other saved resources.
- *What is `createSelector` for?* It memoizes derived data such as filtered resources. It recalculates only when its inputs change.
- *Why is the daily counter reset each day?* The saved object has a date. If the date is not today, the count is treated as 0.

**Forms and async**
- *How is validation done?* `AuthModal` checks email format, password length and matching confirmation before it sends the request. `AddResourceModal` requires a title and URL.
- *What is a controlled component?* An input whose `value` comes from state and whose `onChange` updates that state. React is the single source of truth.
- *How does the login request work?* `AuthModal` calls `request` from `ApiContext`, which wraps `fetch`. The call uses `async`/`await`, so a `try`/`catch` shows an error message if it fails.

**Testing**
- *What kinds of tests are there?* Unit tests check reducers, selectors and the hook. Integration tests check the form, the to-do list and the full route table. UI tests check the card and the route guard.
- *Why mock `ApiContext`?* It uses `import.meta.env`, which is a Vite feature that Jest cannot run. The tests that do not call the API replace it with a stub.
- *What does `getByRole` do?* It finds elements by their accessible role and name, which is how a screen reader sees them. It fails if a control has no label, so it also checks accessibility.
- *Why Jest and not Vitest?* The syllabus names Jest. Vitest would work better with Vite, but the setup needs Babel for Jest.

**Build and deploy**
- *What does Vite do?* It runs a dev server with fast hot reloading. For production, it bundles, minifies and splits the code.
- *Why `vercel.json` and `_redirects`?* With `BrowserRouter`, the server has to return `index.html` for every path. Otherwise refreshing `/dashboard/category/ai-ml` returns a server 404.
- *What is `VITE_API_BASE_URL`?* A build-time environment variable. Vite only exposes variables that start with `VITE_`.

**Honest limitations (say these yourself before the examiner does)**
- The login API is a **development mock**. It is in memory, stores passwords in plain text, and is not secure. A real app needs a backend with hashed passwords and sessions or tokens.
- Protected routes check a user in `localStorage`. A user could fake it. Real protection must be enforced on the server.
- Data lives in one browser. There is no sync between devices.
- The app never touches the DOM directly, because React handles that. The syllabus's DOM topic is covered by the React event model and by focus management with refs, but a vanilla-JS DOM page is not included.
- The repository contains two separate apps: `Link-value/` and `Link-value-v2/`.

## 8. Next steps if asked "what would you add next?"

- A real backend (Express or similar) with a database and hashed passwords.
- Server-side protection for `/my-study`.
- Drag-and-drop ordering for tasks.
- Sync notes and tasks across devices.
- Accessibility audit with an automated tool such as axe.
