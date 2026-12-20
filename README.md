# Campus Flow – Student Productivity Platform

A React web app that helps university students organize their courses, manage their tasks and keep track of deadlines.

## Tech stack

- React + Vite
- React Router (pages, dynamic routes for course and task details, 404 page)
- Axios for all API calls
- json-server as a fake REST API (data is saved in `db.json`)
- Context API: `DataContext` (courses and tasks), `ProfileContext` (profile and theme), `ToastContext` (success / error messages)

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:5173. The API runs on http://localhost:3001.

## Features

- **Dashboard:** total courses and tasks, number of tasks in each status, upcoming deadlines, recently updated tasks.
- **Courses:** list, add, edit and delete courses, and a details page that shows the course's tasks.
- **Tasks:** list, add, edit and delete tasks, change the status, and a details page for each task.
- **Search, filter and sort:** search by title, filter by status, priority and course (together), sort by due date or priority.
- **Profile & Settings:** view and edit the profile, choose light or dark theme.
- **Bonus:** the delete confirmation and the forms open in a modal made with `createPortal`, and `useRef` focuses the first input when a form opens.

## API (json-server)

| Method | Endpoint |
| --- | --- |
| GET, POST | `/courses`, `/tasks` |
| PUT, DELETE | `/courses/:id`, `/tasks/:id` |
| PATCH | `/tasks/:id` (status) |
| GET, PUT, PATCH | `/profile` |

## Project structure

```
src/
  api/          axios client + courses, tasks and profile requests
  components/   layout, modals, forms, badges, task item, filters
  context/      DataContext, ProfileContext, ToastContext
  pages/        one component for each route
  styles/       css files
  utils/        constants, dates, filter and sort functions
```

## Team and branches

| Member | Branch | Part |
| --- | --- | --- |
| Demyana Yasser | `demyana-yasser` | Dashboard (stats, tasks by status, upcoming deadlines, recently updated), layout and sidebar, routing, 404 page, loading data from the API, loading / error / empty states and toasts |
| Menna Fathy | `menna-fathy` | Courses: list, add / edit / delete, course details with its tasks, courses API (CRUD) |
| Dai Ahmed | `dai-ahmed` | Tasks: list, add / edit / delete, task details, status, priority, linking a task to a course, tasks API (CRUD) |
| Mariam Labib | `mariam-labib` | Search, filters and sorting, profile and settings, light / dark theme, shared Axios setup, confirmation modal with a portal (bonus) |
