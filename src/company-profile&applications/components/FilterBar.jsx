export default function FilterBar({ query, setQuery, filter, setFilter }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div className="flex gap-2 w-full sm:w-auto">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search Applicants" className="w-full sm:w-72 px-3 py-2 border rounded" />
        <button className="px-3 py-2 border rounded text-sm">Filter</button>
      </div>

      <div className="flex gap-2 items-center">
        <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="px-3 py-2 border rounded text-sm">
          <option value="All">All stages</option>
          <option value="Interview">Interview</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Declined">Declined</option>
          <option value="Hired">Hired</option>
        </select>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border rounded text-sm">Pipeline View</button>
          <button className="px-3 py-2 bg-white border rounded text-sm">Table View</button>
        </div>
      </div>
    </div>
  );
}
