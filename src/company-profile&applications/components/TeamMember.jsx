export default function TeamMember({ member }) {
  return (
    <div className="flex items-center gap-3 p-3  rounded hover:shadow-sm bg-white">
      <img src={member.img} alt={member.name} className="h-12 w-12 rounded-full object-cover" />
      <div>
        <div className="font-medium text-sm">{member.name}</div>
        <div className="text-sm text-gray-600">{member.title}</div>
      </div>
    </div>
  )
}
