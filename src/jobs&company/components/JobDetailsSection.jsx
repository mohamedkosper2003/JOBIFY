// import { useEffect } from "react";
import ApplicationProgress from "./ApllicationsProgress";

const JobDetailsSection = ({ job }) => {
  if (!job) return null;

console.log("jobs", job)

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div>
              <h2 className="font-bold text-xl mb-3 text-gray-900">
                Description
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {job.description ||
                  "Stripe is looking for Social Media Marketing expert to help manage our online networks."}
              </p>
            </div>

            {/* Responsibilities */}
            <div>
              <h2 className="font-bold text-xl mb-3 text-gray-900">
                Responsibilities
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Community engagement to ensure that is supported and
                    actively represented online
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Focus on social media content development and publication
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Marketing and strategy support
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Stay on top of trends on social media platforms, and suggest
                    content ideas to the team
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Engage with online communities
                  </span>
                </li>
              </ul>
            </div>

            {/* Who You Are */}
            <div>
              <h2 className="font-bold text-xl mb-3 text-gray-900">
                Who You Are
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    You get energy from people and enjoying the ideal work
                    environment
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    You have a sense for beautiful spaces and office experiences
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    You are a confident office manager, have added
                    responsibilities
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    You're detail-oriented and creative
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    You're a growth marketer and know how to run campaigns
                  </span>
                </li>
              </ul>
            </div>

            {/* Nice-To-Haves */}
            <div>
              <h2 className="font-bold text-xl mb-3 text-gray-900">
                Nice-To-Haves
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Fluent in English
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Project management skills
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 mt-0.5 mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
                      <path
                        d="M14 7L8.5 12.5L6 10"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm">
                    Copy editing skills
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sidebar - Right Side */}
          <div className="lg:col-span-1 space-y-6">
            {/* About this role */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-base mb-4 text-gray-900">
                About this role
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-start pb-4 border-b border-gray-100">
                  <ApplicationProgress
                    applied={job.applied}
                    capacity={job.capacity}
                    jobId={job.id}
                  />
                </div>
                <div className="flex justify-between items-start pb-4 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Apply Before</span>
                  <span className="text-gray-900 text-sm font-medium">
                    {job.applyBefore}
                  </span>
                </div>
                <div className="flex justify-between items-start pb-4 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Job Posted On</span>
                  <span className="text-gray-900 text-sm font-medium">
                    {job.postedDate}
                  </span>
                </div>
                <div className="flex justify-between items-start pb-4 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Job Type</span>
                  <span className="text-gray-900 text-sm font-medium">
                    {job.employmentType || "Full-Time"}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-gray-500 text-sm">Salary</span>
                  <span className="text-gray-900 text-sm font-medium">
                    {job.salary} EGP
                  </span>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-base mb-4 text-gray-900">
                Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-amber-50 text-amber-600 text-sm rounded-full font-medium">
                  {job.category || "Marketing"}
                </span>
                <span className="px-3 py-1 bg-green-50 text-green-600 text-sm rounded-full font-medium">
                  Design
                </span>
              </div>
            </div>

            {/* Required Skills */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-base mb-4 text-gray-900">
                Required Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.tags && job.tags.length > 0
                  ? job.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-gray-50 text-blue-600 text-sm rounded border border-gray-200 font-medium"
                      >
                        {tag}
                      </span>
                    ))
                  : [
                      "Project Management",
                      "Copywriting",
                      "Social Media Marketing",
                      "English",
                      "Copy Editing",
                    ].map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-gray-50 text-blue-600 text-sm rounded border border-gray-200 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsSection;