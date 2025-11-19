import { MapPin, Users, Calendar, Building2, Globe } from "lucide-react";

export default function CompanyHeader({
  logo,
  name,
  website,
  stats = [],
  jobsCount,
}) {
console.log("website" , website)
  return (
    <header className="bg-gradient-to-b from-[#F8F8FD] to-white border-b py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">

        {/* ===== Logo ===== */}
        <div className="flex-shrink-0 flex justify-center md:justify-start md:w-auto">
          <img
            src={logo}
            alt={`${name} logo`}
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl object-cover border border-gray-200 bg-white p-3 shadow-md"
          />
        </div>

        {/* ===== Text Content ===== */}
        <div className="flex-1 text-center md:text-left w-full">
          {/* === Top Row: name + website + button === */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Company Name & Website */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-snug break-words">
                {name}
              </h1>
              {website && (
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#635BFF] hover:underline text-sm block break-all"
                >
                  <div className="flex justify-center md:justify-start items-center gap-1">
                    <Globe size={14} />
                    {website.replace("https://", "").replace("http://", "")}
                  </div>
                </a>
              )}
            </div>
            

            {/* Jobs Button */}
            {jobsCount && (
              <button className="px-5 py-2 bg-[#F5F4FF] text-[#635BFF] font-medium rounded-lg border border-[#E2E0FF] hover:bg-[#EDEBFF] transition text-sm w-fit mx-auto md:mx-0">
                {jobsCount} Open Jobs
              </button>
            )}
          </div>

          {/* === Stats Section === */}
          {stats.length > 0 && (
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((s) => {
                let Icon;
                switch (s.label.toLowerCase()) {
                  case "founded":
                    Icon = Calendar;
                    break;
                  case "employees":
                    Icon = Users;
                    break;
                  case "location":
                    Icon = MapPin;
                    break;
                  case "industry":
                    Icon = Building2;
                    break;
                  default:
                    Icon = Globe;
                }

                return (
              <div
  key={s.label}
  className="w-full sm:w-auto md:flex-1 flex items-start sm:items-center gap-3 bg-white rounded-xl p-3 sm:p-4 border border-gray-100 shadow-sm hover:shadow transition"
>
  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gray-50 rounded-lg">
    <Icon size={18} className="text-[#635BFF]" />
  </div>

  <div className="min-w-0">
    <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-wide truncate">
      {s.label}
    </p>
    <p className="font-medium text-gray-800 text-sm truncate">
      {s.value}
    </p>
  </div>
</div>

                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
