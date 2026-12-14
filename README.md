# Link Value — CS Study Resource Hub

Link Value is a React single-page app for discovering computer science learning
resources and tracking study progress. Resources can be searched and filtered,
and user changes are saved in the browser.

This app is in the `Link-value/` folder. The separate simplified app is in
`Link-value-v2/`.

## How the app is put together

The browser first loads [`index.html`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/index.html), which
defines page metadata, the `root` element, and the React entry script.
[`src/main.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/main.jsx) mounts React and wraps the app in
the Redux store provider, API context provider, and React Router's
`BrowserRouter`.

[`src/App.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/App.jsx) defines the `/` landing page and
`/dashboard` route, reads shared state from Redux, and passes data and event
handlers to its child components. Unrecognized paths redirect to `/`.

| Area | Components and code |
| --- | --- |
| Landing page | [`Hero.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Hero.jsx), [`Features.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Features.jsx), [`CategoriesSection.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/CategoriesSection.jsx), [`StatsSection.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/StatsSection.jsx), [`CtaSection.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/CtaSection.jsx), and [`Footer.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Footer.jsx) |
| Navigation | [`Navbar.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Navbar.jsx) |
| Resource dashboard | [`Dashboard.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Dashboard.jsx) composes [`Sidebar.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Sidebar.jsx) and a grid of [`ResourceCard.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/ResourceCard.jsx) cards |
| Resource and account forms | [`AddResourceModal.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/AddResourceModal.jsx) and [`AuthModal.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/AuthModal.jsx) |
| Redux state | [`store.js`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/store/store.js) configures the Redux store. [`appSlice.js`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/store/appSlice.js) contains shared state, actions, reducers, selectors, and resource-persistence middleware. |
| API and browser storage | [`ApiContext.jsx`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/context/ApiContext.jsx) provides API requests; [`storage.js`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/utils/storage.js) loads, migrates, and saves resource data. |
| Resource content | [`initialResources.json`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/data/initialResources.json) contains starting resources. |
| Styling | [`index.css`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/index.css) defines global styles and theme tokens. The app and components also have focused stylesheets, including [`App.css`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/App.css), [`Dashboard.css`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/Dashboard.css), and [`ResourceCard.css`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/src/components/ResourceCard.css). |

## Implemented features

- Browse the landing page and resource dashboard using React Router routes.
- Switch between light and dark themes with the navbar toggle. The selected
  theme is saved in browser `localStorage`.
- Explore resources in **Core CS**, **AI/ML**, **Web Dev**, and **Academics**
  categories.
- Search resource titles, descriptions, categories, study periods, and tags;
  filter by category, study period, or tag.
- Add resources with a title, URL, category, study period, status, tags, and
  description; delete resources; and cycle status through **To Read**,
  **In Progress**, and **Mastered**.
- Save resource changes in browser `localStorage`. Existing data is migrated
  from earlier storage versions, excluding removed categories.
- Use login and sign-up forms with client-side validation and API error
  handling. Authentication requires an external backend; this repository does
  not include one.
- Use the responsive React interface, built with reusable components and
  styled with CSS.

### Implementation highlights

- **HTML and accessibility:** JSX renders semantic elements such as `nav`,
  `main`, `section`, `aside`, `article`, and `footer`. Search has an accessible
  label, the authentication panel has dialog semantics, and global styles
  include visible keyboard focus and reduced-motion support.
- **CSS:** Shared variables define colors, typography, spacing, and other theme
  values. The styles use the CSS box model, Flexbox, Grid, responsive
  breakpoints, and media queries.
- **JavaScript and ES modules:** The source uses variables, functions, arrays,
  objects, iteration, imports/exports, arrow functions, destructuring, spread
  syntax, and event handlers.
- **React:** Components render lists and conditional UI. `useState` manages
  local form and modal state; `useEffect` handles navbar scroll state. The
  project uses reusable components and passes data and callbacks through props.
- **Routing:** React Router maps `/` to the landing page and `/dashboard` to the
  resource dashboard. Unknown paths redirect to the landing page.
- **Shared state:** Redux Toolkit manages resource and explorer state.
  Memoized selectors derive filtered resources and category counts. React
  Context provides the API request helper.
- **Forms and async requests:** Resource and authentication forms use
  controlled inputs. The authentication form uses `async`/`await` and Fetch
  through the shared API context, with validation, submission state, and
  visible errors.
- **Browser storage and JSON:** Initial resource data is supplied as JSON.
  Resource state is persisted in `localStorage` and older saved data is
  migrated. The light/dark theme preference is persisted separately.
- **Responsive interface:** CSS media queries adapt the landing page, dashboard,
  and component layouts for narrower screens.

### Features not implemented

Routing is implemented with React Router: `/`, `/dashboard`, nested category and resource routes, a protected `/my-study` page, and a 404 page. The study space (to-do list, focus timer, daily counter) and the per-resource notes page demonstrate additional React patterns. See the **New features** section below and [VIVA_GUIDE.md](VIVA_GUIDE.md) for an explanation of the code.

The app does not implement toasts, tabs, sorting,
pagination, infinite scrolling, debounced search, retry logic, or movie/GitHub
profile viewers.

The source uses Git and can be edited in VS Code, but those are development
tools rather than features in the running application.

## Technology stack

- React 18 and JSX
- Vite for local development and production builds
- React Router for client-side navigation
- Redux Toolkit and React Redux for shared app state
- React Context and Fetch for API requests
- CSS and Lucide React icons
- Browser `localStorage` for resource persistence

Dependency and script definitions are in [`package.json`](https://github.com/ankesh2008/Link-value/blob/main/Link-value/package.json).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

Create a production build with:

```bash
npm run build
```

## Authentication API configuration

The login and sign-up forms send JSON requests to:

- `POST /api/auth/login` with `{ "email", "password" }`
- `POST /api/auth/signup` with `{ "name", "email", "password" }`

Set `VITE_API_BASE_URL` in a local `.env` file to the API server's base URL.
Successful responses should contain a `user` object, for example:
`{ "user": { "name": "Ada", "email": "ada@example.com" } }`. API errors are
shown in the form. No authentication backend is included in this project.

## New features

[#new-features](#new-features)

| Route | What it does | Concepts |
| --- | --- | --- |
| `/` | Landing page | Components, props |
| `/dashboard` | All resources | Nested layout route (`<Outlet />`) and index route |
| `/dashboard/category/:categorySlug` | One category, e.g. `/dashboard/category/ai-ml` | Dynamic route param, 404 for unknown slugs |
| `/dashboard/resource/:resourceId` | Resource detail with personal notes | Dynamic param, `useRef` focus, custom hook |
| `/my-study` | To-do list, focus timer, daily goal | Protected route, `useEffect` cleanup, `useMemo`, `useCallback`, lazy loading |
| `*` | Unknown URLs redirect to the 404 page | Catch-all route |

- **Custom hook:** `useLocalStorage` (`Link-value/src/hooks/useLocalStorage.js`) keeps state in sync with `localStorage`, and is reused for notes, tasks and the daily counter.
- **Code splitting:** the detail and study pages load with `React.lazy` and `Suspense`.
- **Performance:** `ResourceCard` is wrapped in `React.memo`, and the dashboard passes stable callbacks.
- **Error boundary:** a render error shows a fallback page instead of a blank screen.

### Login in local development

The login form calls `/api/auth/login` and `/api/auth/signup`. There is no production backend in this repository, so `npm run dev` runs a **mock** of these endpoints (see `mockAuthApi` in `Link-value/vite.config.js`). It is in memory, resets when the server restarts, and is not secure. It exists so the protected page can be demonstrated locally.

## Testing

```
npm test
```

Jest and React Testing Library are configured with `jest.config.cjs` and `babel.config.cjs`. The suite has 38 tests:

- **Unit:** reducers and selectors (`appSlice.test.js`) and the `useLocalStorage` hook.
- **Integration:** the add-resource form, the to-do list, and the full route table (`routes.test.jsx`).
- **UI:** the resource card and the protected-route gate.

## Environment variables

Copy `.env.example` to `.env`. `VITE_API_BASE_URL` sets the base URL for the auth API. Leave it empty to use the same origin.
