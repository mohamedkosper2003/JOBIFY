export default function StatItem({ label, value }) {
  return (
    <div className="bg-gray-50 p-3 rounded text-sm flex flex-col">
      <div className="text-md font-semibold text-gray-500">{label}</div>
      <div className="font-semibold text-sm mt-1">{value}</div>
    </div>
  )
}
