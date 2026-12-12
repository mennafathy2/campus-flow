import { PRIORITIES, SORT_OPTIONS, STATUSES } from '../utils/constants';

export default function TaskFilters({ filters, sort, courses, onFilterChange, onSortChange, onClear, hasActive }) {
  const change = (e) => onFilterChange(e.target.name, e.target.value);

  return (
    <div className="filters" role="search">
      <input
        className="search"
        type="search"
        name="q"
        placeholder="Search tasks by title…"
        aria-label="Search tasks by title"
        value={filters.q}
        onChange={change}
      />
      <select name="status" aria-label="Filter by status" value={filters.status} onChange={change}>
        <option value="all">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <select name="priority" aria-label="Filter by priority" value={filters.priority} onChange={change}>
        <option value="all">All priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      <select name="course" aria-label="Filter by course" value={filters.course} onChange={change}>
        <option value="all">All courses</option>
        {courses.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.code}
          </option>
        ))}
      </select>
      <select aria-label="Sort tasks" value={sort} onChange={(e) => onSortChange(e.target.value)}>
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hasActive && (
        <button type="button" className="btn btn-ghost" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
