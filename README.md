# Campus Flow – Student Productivity Platform

A React web app that helps university students organise their courses, manage academic tasks, track deadlines and monitor their progress.

## Tech stack

- **React 19** + **Vite**
- **React Router 7**: routes for every section, dynamic routes for course and task details, and a 404 page
- **Axios**: every read and write goes through a mock REST API
- **json-server**: mock REST API backed by `db.json`
- **Context API**: `DataContext` (courses + tasks), `ProfileContext` (profile + theme), `ToastContext` (success / error messages)

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts both servers:

| Server | URL |
| --- | --- |
| React app (Vite) | http://localhost:5173 |
| Mock API (json-server) | http://localhost:3001 |

You can also run them separately with `npm run server` and `npm run client`.

## Features

| Section | What it does |
| --- | --- |
| Dashboard | Total courses and tasks, overdue count, completion rate, tasks by status, upcoming deadlines, recently updated tasks, links to every section |
| Courses | List, add, edit and delete courses (name, code, instructor, description, colour); course details page with that course's tasks |
| Tasks | List and board views, add, edit and delete tasks, change status in place (board supports drag and drop), task details page |
| Search, filter and sort | Search by title; filter by status, priority and course (filters combine); sort by due date or priority; filters are kept in the URL |
| Profile and settings | View and edit profile; theme (light / dark / system) and default task sorting |

### React concepts covered

- **Hooks**: `useState`, `useEffect`, `useCallback`, `useMemo`, `useRef`, `useContext`, plus a custom hook (`useTaskEditor`)
- **API states**: loading spinners, error screens with retry, success / error toasts; local state is updated after every request so all pages stay consistent
- **HTTP methods**: GET (lists, profile), POST (create), PUT (edit course / task / profile), PATCH (task status, preferences), DELETE
- **Bonus: portals**: `ConfirmModal` (and the form modal) render with `createPortal` into `#modal-root`
- **Bonus: refs**: forms focus their first input when opened; the confirm dialog focuses Cancel

## API endpoints (json-server)

| Method | Endpoint |
| --- | --- |
| GET / POST | `/courses`, `/tasks` |
| PUT / DELETE | `/courses/:id`, `/tasks/:id` |
| PATCH | `/tasks/:id` |
| GET / PUT / PATCH | `/profile` |

## Project structure

```
src/
  api/          Axios client and one module per resource
  components/   Layout, modals, forms, badges, task item, filters
  context/      DataContext, ProfileContext, ToastContext
  hooks/        useTaskEditor
  pages/        One component per route
  styles/       base, tasks, courses, filters, profile (incl. dark theme)
  utils/        constants, dates, filtering / sorting helpers
```

## Team and branches

| Member | Branch | Part |
| --- | --- | --- |
| Demyana Yasser | `demyana-yasser` | Project setup, Axios API layer, contexts, layout and routing, shared components (portal modals), Dashboard, 404 page |
| Dai Ahmed | `dai-ahmed` | Tasks management: task list and board, add / edit / delete, status updates, task details |
| Menna Fathy | `menna-fathy` | Courses management: course list, add / edit / delete, course details with its tasks |
| Mariam Labib | `mariam-labib` | Search, filtering and sorting; profile and settings; dark theme |
