import React from 'react';

export default function SearchBar({ search, setSearch, sort, setSort, order, setOrder }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 grid md:grid-cols-4 gap-3">
      <input
        className="border rounded p-2 w-full md:col-span-2"
        placeholder="Search by name or description…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select className="border rounded p-2" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="created_at">Created</option>
        <option value="updated_at">Updated</option>
        <option value="name">Name</option>
        <option value="id">ID</option>
      </select>
      <select className="border rounded p-2" value={order} onChange={e => setOrder(e.target.value)}>
        <option value="desc">Desc</option>
        <option value="asc">Asc</option>
      </select>
    </div>
  );
}