export default function JobListItem({job}){
  return (
    <div className="p-4 border rounded flex items-center justify-between">
      <div>
        <div className="font-medium">{job.title}</div>
        <div className="text-sm text-gray-600">{job.company} • {job.location}</div>
      </div>
      <div className="text-sm text-green-600 font-medium">{job.type}</div>
    </div>
  )
}