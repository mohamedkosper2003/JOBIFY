export default function ApplicantCard({ applicant, onView }) {
  return (
    <div className="bg-white border rounded-lg p-3 flex items-start gap-3 hover:shadow-sm">
      <input type="checkbox" className="mt-2" />
      <img src={applicant.avatar} alt={applicant.name} className="w-12 h-12 rounded-full object-cover" />
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-medium text-sm">{applicant.name}</div>
            <div className="text-xs text-gray-500">{applicant.role} • {applicant.location}</div>
          </div>

          <div className="text-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">★</span>
              <span className="text-sm font-medium">{applicant.score?.toFixed?.(1) ?? '-'}</span>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="text-xs text-gray-500">Applied: {applicant.appliedDate}</div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 text-xs rounded-full ${applicant.stage === 'Interview' ? 'bg-yellow-50 text-yellow-700' : applicant.stage === 'Shortlisted' ? 'bg-purple-50 text-purple-700' : applicant.stage === 'Declined' ? 'bg-red-50 text-red-700' : applicant.stage === 'Hired' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
              {applicant.stage}
            </span>
            <button onClick={() => onView(applicant)} className="px-3 py-1 border rounded text-sm text-indigo-700">See Application</button>
          </div>
        </div>
      </div>
    </div>
  );
}
