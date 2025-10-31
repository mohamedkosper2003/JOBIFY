import { Link } from "react-router-dom";
import team1 from "../../../public/images2/team-1.png";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { RxTwitterLogo } from "react-icons/rx";
import { BsGlobe2 } from "react-icons/bs";
export default function ApplicantDetails() {
  const applicant = {
    name: "Jerome Bell",
    title: "Product Designer",
    rating: 4.0,
    appliedJob: {
      title: "Product Development",
      category: "Marketing",
      type: "Full-Time",
      appliedDaysAgo: 2,
      stage: "Interview",
    },
    contact: {
      email: "jeromeBell45@email.com",
      phone: "+44 1245 572 135",
      instagram: "instagram.com/jeromebell",
      twitter: "twitter.com/jeromebell",
      website: "www.jeromebell.com",
    },
    personal: {
      gender: "Male",
      dob: "March 23, 1995 (26 y.o)",
      languages: "English, French, Bahasa",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
    },
    professional: {
      about: `I'm a product designer + filmmaker currently working remotely at Twitter from beautiful Manchester, United Kingdom. I'm passionate about designing digital products that have a positive impact on the world.

For 10 years, I've specialised in interface, experience & interaction design as well as working in user research and product strategy for product agencies, big tech companies & start-ups.`,
      currentJob: "Product Designer",
      experience: "4 Years",
      qualification: "Bachelors in Engineering",
      skills: ["Project Management", "Copywriting", "English"],
    },
  };

  return (
    <div className="flex gap-6 ">
      {/* LEFT SIDEBAR CARD */}
      <aside className="w-[320px] bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
            <img src={team1} alt="img" className="rounded-4xl"></img>
          </div>
          <div>
            <div className="font-semibold text-lg text-link">{applicant.name}</div>
            <div className="text-sm text-gray-500 font-bold">{applicant.title}</div>
            <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
              ★ <span className="text-gray-700">{applicant.rating}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gray-50 p-3 rounded-md border border-gray-100">
          <div className="text-xs text-gray-600 mb-1 font-semibold">Applied Jobs</div>
          <div className="font-medium">{applicant.appliedJob.title}</div>
          <div className="text-xs text-gray-600 font-semibold">
            {applicant.appliedJob.category} • {applicant.appliedJob.type}
          </div>
          <div className="mt-3 text-xs text-gray-600 font-semibold">
            {applicant.appliedJob.appliedDaysAgo} days ago
          </div>
        </div>

        <div className="mt-6">
          <div className="text-xs text-gray-700 mb-2">Stage</div>
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-indigo-500"></div>
          </div>
          <div className="text-xs text-gray-700 mt-1 font-bold">
            {applicant.appliedJob.stage}
          </div>
        </div>

        <Link
          to="#"
          className="mt-4 inline-block w-full text-center px-4 py-2 rounded-md border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition"
        >
          Schedule Interview
        </Link>

        <div className="mt-8">
          <div className=" text-gray-500 font-semibold mb-2 text-lg">Contact</div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>
              <span className="flex justify-start items-center text-[1rem]"><HiOutlineMail className="mt-1 me-3" size={20} />{applicant.contact.email}</span>
            </li>
            <li className="flex justify-start items-center text-[1rem]"><FiPhoneCall className="mt-1 me-3" size={20} /> {applicant.contact.phone}</li>
            <li className="flex justify-start items-center">
            <FaInstagram className="mt-1 me-3" size={20}  />
              <a
                href={`https://${applicant.contact.instagram}`}
                className="text-indigo-600 hover:underline text-[1rem]"
              >
                {applicant.contact.instagram}
              </a>
            </li>
            <li className="flex justify-start items-center">
            <RxTwitterLogo className="mt-1 me-3" size={20}  />
              <a
                href={`https://${applicant.contact.twitter}`}
                className="text-indigo-600 hover:underline text-[1rem]"
              >
                {applicant.contact.twitter}
              </a>
            </li>
            <li className="flex justify-start items-center">
            <BsGlobe2 className="mt-1 me-3" size={20}  />
              <a
                href={`https://${applicant.contact.website}`}
                className="text-indigo-600 hover:underline text-[1rem]"
              >
                {applicant.contact.website}
              </a>
            </li>
          </ul>
        </div>
      </aside>

      {/* RIGHT SECTION */}
      <section className="flex-1">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          {/* Tabs and More Actions */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div className="flex gap-4">
              {["Applicant Profile", "Resume", "Hiring Progress", "Interview Schedule"].map(
                (tab, idx) => (
                  <button
                    key={idx}
                    className={`px-3 py-2 text-sm ${
                      idx === 0
                        ? "border-b-2 border-indigo-600 text-indigo-600 font-medium"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
            <button className="px-3 py-2 rounded-md bg-indigo-50 text-indigo-600 text-sm font-medium">
              More Action
            </button>
          </div>

          {/* Personal Info */}
          <div className="mt-6">
            <h4 className="font-semibold text-gray-800 mb-3 text-lg">Personal Info</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Full Name</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.name}</div>
              </div>
              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Gender</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.personal.gender}</div>
              </div>

              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Date of Birth</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.personal.dob}</div>
              </div>
              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Language</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.personal.languages}</div>
              </div>

              <div className="col-span-2">
                <div className="text-gray-600 text-[1rem] font-semibold">Address</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.personal.address}</div>
              </div>
            </div>
          </div>

          {/* Professional Info */}
          <div className="mt-8">
            <h4 className="font-semibold text-gray-800 mb-3">Professional Info</h4>
            <div className="text-sm text-gray-700 whitespace-pre-line">
              {applicant.professional.about}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Current Job</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.professional.currentJob}</div>
              </div>
              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Experience in Years</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.professional.experience}</div>
              </div>

              <div>
                <div className="text-gray-600 text-[1rem] font-semibold">Highest Qualification Held</div>
                <div className="text-link text-[0.9rem] font-semibold">{applicant.professional.qualification}</div>
              </div>
              <div className="flex justify-start items-center">
                <div className="text-gray-600 text-[1rem] font-semibold me-5">Skill set</div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {applicant.professional.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-1 text-xs rounded-full text-[#56CDAD] bg-[#56CDAD1A] font-semibold text-[0.8rem]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}