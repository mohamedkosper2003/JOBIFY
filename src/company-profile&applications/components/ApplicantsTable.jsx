export default function ApplicantsTable({ applicants, onView }) {
  return (
    <div className="bg-white border rounded-lg overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs text-gray-500"><input type="checkbox" /></th>
            <th className="px-4 py-3 text-left text-xs text-gray-500">Full Name</th>
            <th className="px-4 py-3 text-left text-xs text-gray-500">Score</th>
            <th className="px-4 py-3 text-left text-xs text-gray-500">Hiring Stage</th>
            <th className="px-4 py-3 text-left text-xs text-gray-500">Applied Date</th>
            <th className="px-4 py-3 text-left text-xs text-gray-500">Job Role</th>
            <th className="px-4 py-3 text-right text-xs text-gray-500">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {applicants.map(a => (
            <tr key={a.id} className="hover:bg-gray-50">
              <td className="px-4 py-3"><input type="checkbox" /></td>

              <td className="px-4 py-3 flex items-center gap-3">
                <img src={a.avatar} alt={a.name} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <div className="font-medium text-sm">{a.name}</div>
                  <div className="text-xs text-gray-500">{a.email}</div>
                </div>
              </td>

              <td className="px-4 py-3 text-sm">{a.score?.toFixed?.(2) ?? '-'}</td>

              <td className="px-4 py-3 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${a.stage === 'Interview' ? 'bg-yellow-50 text-yellow-700' : a.stage === 'Shortlisted' ? 'bg-purple-50 text-purple-700' : a.stage === 'Declined' ? 'bg-red-50 text-red-700' : a.stage === 'Hired' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                  {a.stage}
                </span>
              </td>

              <td className="px-4 py-3 text-sm">{a.appliedDate}</td>
              <td className="px-4 py-3 text-sm">{a.role}</td>

              <td className="px-4 py-3 text-right">
                <button onClick={() => onView(a)} className="px-3 py-1 border rounded text-sm text-indigo-700">See Application</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
