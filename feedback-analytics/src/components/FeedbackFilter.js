import React from 'react';

function FeedbackFilter({ roleFilter, setRoleFilter, search, setSearch }) {
  return (
    <div className="filters">
      <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
        <option value="All">All Roles</option>
        <option value="Student">Student</option>
        <option value="Teacher">Teacher</option>
      </select>
      <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
    </div>
  );
}

export default FeedbackFilter;
