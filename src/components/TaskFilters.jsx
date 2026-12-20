import { PRIORITIES, STATUSES } from '../utils/constants';

export default function TaskFilters({ filters, setFilters, sortBy, setSortBy, courses }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ search: '', status: 'all', priority: 'all', course: 'all' });
  };

  return (
    <div className="filters">
      <input
        className="search"
        type="search"
        name="search"
        placeholder="Search tasks by title…"
        value={filters.search}
        onChange={handleChange}
      />
      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="all">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <select name="priority" value={filters.priority} onChange={handleChange}>
        <option value="all">All priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      <select name="course" value={filters.course} onChange={handleChange}>
        <option value="all">All courses</option>
        {courses.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.code}
          </option>
        ))}
      </select>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="dueDate">Due date</option>
        <option value="priority">Priority</option>
      </select>
      <button type="button" className="btn btn-ghost" onClick={clearFilters}>
        Clear filters
      </button>
    </div>
  );
}
