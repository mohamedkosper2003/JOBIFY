import CompanyHeader from '../../company-profile&applications/components/CompanyHeader';
import StatItem from '../../company-profile&applications/components/StatItem';
// import TechChip from '../../company-profile&applications/components/TechChip';
import TeamMember from '../../company-profile&applications/components/TeamMember';
// import JobListItem from '../../company-profile&applications/components/JobListItem';

import logo from '../../../public/images2/company-logo.png';
import office1 from '../../../public/images2/company-office1.png'
import office2 from '../../../public/images2/company-office2.png'
import office3 from '../../../public/images2/company-office3.png'
import office4 from '../../../public/images2/company-office4.png'

import team1 from '../../../public/images2/team-1.png'
import team2 from '../../../public/images2/team-2.png'
import team3 from '../../../public/images2/team-3.png'
import team4 from '../../../public/images2/team-4.png'
import team5 from '../../../public/images2/team-5.png'

export default function Company() {
  const stats = [
    { label: 'Founded', value: 'July 31, 2011' },
    { label: 'Employees', value: '4000+' },
    { label: 'Location', value: '20 countries' },
    { label: 'Industry', value: 'Payment Gateway' },
  ]

  const tech = ['HTML 5', 'CSS 3', 'JavaScript', 'Ruby', 'Mixpanel', 'Framer']

  const team = [
    { name: 'Célestin Gardinier', title: 'CEO & Co-Founder', img: team1 },
    { name: 'Reynaud Colbert', title: 'Co-Founder', img: team2 },
    { name: 'Arienne Lyon', title: 'Managing Director', img: team3 },
    { name: 'Bernard Alexander', title: 'Managing Director', img: team4 },
    { name: 'Louise Parker', title: 'Operations Lead', img: team5 },
  ]

  const perks = [
    'Full Healthcare',
    'Unlimited Vacation',
    'Skill Development',
    'Team Summits',
    'Remote Working',
    'Commuter Benefits',
  ]

  const jobs = [
    { id: '1', title: 'Social Media Assistant', company: 'Nomad', location: 'Paris, France', type: 'Full-Time' },
    { id: '2', title: 'Brand Designer', company: 'Dropbox', location: 'San Francisco, USA', type: 'Full-Time' },
    { id: '3', title: 'Interactive Developer', company: 'Terraform', location: 'Hamburg, Germany', type: 'Full-Time' },
  ]

  const offices = [office1, office2, office3, office4]

  return (
    <div className="bg-[#F8F8FD] min-h-screen">
<CompanyHeader 
  logo={logo} 
  name="Stripe" 
  website="https://stripe.com" 
  stats={stats} 
/>

    {/* Main Company Layout */}
<section className=" mx-auto px-4 py-8  grid gap-6 md:grid-cols-3">
  {/* Left: Main Content */}
  <div className="md:col-span-2">
    <div className="bg-white p-6 border rounded-lg shadow-sm space-y-6">
      {/* Profile */}
      <div>
        <h2 className="text-2xl font-semibold text-link">Company Profile</h2>
        <p className="mt-3 text-gray-700 leading-relaxed">
Stripe is a software platform for starting and running internet businesses. Millions of businesses rely on Stripe’s software tools to accept payments, expand globally, and manage their businesses online. Stripe has been at the forefront of expanding internet commerce, powering new business models, and supporting the latest platforms, from marketplaces to mobile commerce sites. We believe that growing the GDP of the internet is a problem rooted in code and design, not finance. Stripe is built for developers, makers, and creators. We work on solving the hard technical problems necessary to build global economic infrastructure—from designing highly reliable systems to developing advanced machine learning algorithms to prevent fraud.        </p>
      </div>

      {/* Stats */}
      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-4 text-link">
        {stats.map((s) => (
          <StatItem key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      {/* Office Gallery */}
      <div>
        <h3 className="font-semibold text-lg text-black">Office Gallery</h3>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <img src={office1} alt="Office 1" className="rounded-lg border object-cover w-full h-52 sm:col-span-2 sm:row-span-2" />
          <img src={office2} alt="Office 2" className="rounded-lg border object-cover w-full h-24" />
          <img src={office3} alt="Office 3" className="rounded-lg border object-cover w-full h-24" />
          <img src={office4} alt="Office 4" className="rounded-lg border object-cover w-full h-24" />
        </div>
      </div>


      {/* Team */}
      <div>
        <h3 className="font-semibold text-lg text-link">Our Team</h3>
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-link ">
          {team.map((m, i) => <TeamMember key={i} member={m} />)}
        </div>
      </div>
    </div>
  </div>

  {/* Right Sidebar */}
  <aside className="space-y-6">
  {/* Contact Section */}
  <div className="p-6 border rounded-lg shadow-sm  bg-white">
    <h3 className="font-semibold text-lg text-gray-900 mb-4">Contact</h3>

    <div className="flex flex-col gap-3 text-sm">
      {/* Twitter */}
      <a
        href="https://twitter.com/stripe"
        className="flex items-center gap-3 border border-[#4640DE]/20 rounded-lg p-3 hover:bg-[#4640DE]/5 transition-all"
      >
        <div className="w-8 h-8 bg-[#4640DE] flex items-center justify-center rounded-md">
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/twitter.svg"
            alt="Twitter"
            className="w-4 h-4 invert"
          />
        </div>
        <div>
          <span className="block text-xs text-gray-400">Twitter</span>
          <span className="text-[#4640DE] font-medium">twitter.com/stripe</span>
        </div>
      </a>

      {/* Facebook */}
      <a
        href="https://facebook.com/StripeHQ"
        className="flex items-center gap-3 border border-[#4640DE]/20 rounded-lg p-3 hover:bg-[#4640DE]/5 transition-all"
      >
        <div className="w-8 h-8 bg-[#4640DE] flex items-center justify-center rounded-md">
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg"
            alt="Facebook"
            className="w-4 h-4 invert"
          />
        </div>
        <div>
          <span className="block text-xs text-gray-400">Facebook</span>
          <span className="text-[#4640DE] font-medium">facebook.com/StripeHQ</span>
        </div>
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com/company/stripe"
        className="flex items-center gap-3 border border-[#4640DE]/20 rounded-lg p-3 hover:bg-[#4640DE]/5 transition-all"
      >
        <div className="w-8 h-8 bg-[#4640DE] flex items-center justify-center rounded-md">
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
            alt="LinkedIn"
            className="w-4 h-4 invert"
          />
        </div>
        <div>
          <span className="block text-xs text-gray-400">LinkedIn</span>
          <span className="text-[#4640DE] font-medium">linkedin.com/company/stripe</span>
        </div>
      </a>
    </div>
  </div>


    {/* Tech Stack */}
    <div className="p-6 border rounded-lg shadow-sm bg-white"> 
      <h3 className="font-semibold text-lg text-link">Tech stack</h3> 
      <p className="text-sm text-gray-600 mt-1"> Learn about the technology and tools that Stripe uses. </p> 
      {/* Icons */}
       <div className="mt-4 grid grid-cols-3 gap-4">
         <div className="flex flex-col items-center">
           <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="w-10 h-10" /> 
           <span className="text-xs mt-1 text-gray-700 font-bold">HTML 5</span>
          </div> 
           <div className="flex flex-col items-center"> 
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="w-10 h-10" /> 
            <span className="text-xs mt-1 text-gray-700 font-bold">CSS 3</span> 
            </div>
            <div className="flex flex-col items-center">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-10 h-10" />
            <span className="text-xs mt-1 text-gray-700 font-bold">JavaScript</span>
             </div>
              <div className="flex flex-col items-center">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg" alt="Ruby" className="w-10 h-10" /> 
              <span className="text-xs mt-1 text-gray-700 font-bold">Ruby</span> 
              </div>
              </div>  
      <a className="inline-block mt-5 text-sm text-blue-600 hover:underline" href="#">View tech stack →</a>
    </div>

    {/* Office Location */}
    <div className="p-6 border rounded-lg shadow-sm bg-white mt-6">
      <h3 className="font-semibold text-lg text-link">Office Location</h3>
      <p className="text-sm text-gray-600 mt-1">Stripe offices spread across 20 countries</p>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center gap-2"><img src="https://flagcdn.com/w20/us.png" alt="US Flag" className="w-5 h-3 rounded-sm border" /><span className='text-toggle'>United States</span></div>
        <div className="flex items-center gap-2"><img src="https://flagcdn.com/w20/gb.png" alt="UK Flag" className="w-5 h-3 rounded-sm border" /><span className='text-toggle'>England</span></div>
        <div className="flex items-center gap-2"><img src="https://flagcdn.com/w20/jp.png" alt="Japan Flag" className="w-5 h-3 rounded-sm border" /><span className='text-toggle'>Japan</span></div>
        <div className="flex items-center gap-2"><img src="https://flagcdn.com/w20/au.png" alt="Australia Flag" className="w-5 h-3 rounded-sm border" /><span className='text-toggle'>Australia</span></div>
        <div className="flex items-center gap-2"><img src="https://flagcdn.com/w20/cn.png" alt="China Flag" className="w-5 h-3 rounded-sm border" /><span className='text-toggle'>China</span></div>
      </div>
      <a className="inline-block mt-5 text-sm text-blue-600 hover:underline" href="#">View countries →</a>
    </div>
  </aside>
</section>

{/* Divider */}
<div className="border-t border-gray-200 mt-12 mb-10"></div>

{/* Perks & Benefits Section (full width) */}
<section className=" mx-auto text-center mb-20 px-4 bg-white py-16 border-t border-gray-200">
  <h2 className="text-2xl font-semibold text-gray-900">Perks & Benefits</h2>
  <p className="text-gray-600 text-sm mt-1 mb-12">
    This job comes with several perks and benefits that support your growth and well-being.
  </p>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
    {[
      { icon: "../../../public/images2/perks1.svg", title: "Full Healthcare", desc: "We believe in thriving communities and that starts with our team being happy and healthy." },
      { icon: "../../../public/images2/perks2.svg", title: "Unlimited Vacation", desc: "You should have a flexible schedule that makes space for family, wellness, and fun." },
      { icon: "../../../public/images2/perks3.svg", title: "Skill Development", desc: "We believe in always learning and leveling up our skills—conference or online course." },
      { icon: "../../../public/images2/perks4.svg", title: "Team Summits", desc: "Every 6 months we have a full team summit where we plan, reflect, and have fun together." },
      { icon: "../../../public/images2/perks5.svg", title: "Remote Working", desc: "We know how you perform your best. Work from home, coffee shop, or anywhere you like." },
      { icon: "../../../public/images2/perks6.svg", title: "Commuter Benefits", desc: "We’re grateful for all the time and energy each team member puts into getting to work every day." },
      { icon: "../../../public/images2/perks7.svg", title: "We Give Back", desc: "We match any donation our employees make so they can support the causes they care about." },
    ].map((perk, index) => (
      <div
        key={index}
        className="flex flex-col items-center text-center transition-all hover:scale-[1.03]"
      >
        <img
          src={perk.icon}
          alt={perk.title}
          className="w-12 h-12 mb-4 text-[#4640DE]"
        />
        <h4 className="font-semibold text-gray-800 mb-1">{perk.title}</h4>
        <p className="text-sm text-gray-600 leading-relaxed">{perk.desc}</p>
      </div>
    ))}
  </div>
</section>

{/* Divider */}
<div className="border-t border-gray-200 mt-8 mb-10"></div>

{/* Open Jobs Section (full width, styled like JobHuntly) */}
<section className="mx-auto mb-20 px-4">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-semibold text-gray-900">Open Jobs</h2>
    <a href="#" className="text-[#4640DE] text-sm font-medium hover:underline flex items-center gap-1">
      Show all jobs →
    </a>
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5  pb-5">
    {[
      { logo: "../../../public/images2/job1.png", title: "Social Media Assistant", company: "Nomad", location: "Paris, France" },
      { logo: "../../../public/images2/job2.png", title: "Social Media Assistant", company: "Netlify", location: "Paris, France" },
      { logo: "../../../public/images2/job3.png", title: "Brand Designer", company: "Dropbox", location: "San Francisco, USA" },
      { logo: "../../../public/images2/job4.png", title: "Brand Designer", company: "Maze", location: "San Francisco, USA" },
      { logo: "../../../public/images2/job5.png", title: "Interactive Developer", company: "Terraform", location: "Hamburg, Germany" },
      { logo: "../../../public/images2/job6.jpg", title: "Interactive Developer", company: "Udacity", location: "Hamburg, Germany" },
      { logo: "../../../public/images2/job7.png", title: "HR Manager", company: "Packer", location: "Lucern, Switzerland" },
      { logo: "../../../public/images2/job8.png", title: "HR Manager", company: "Webflow", location: "Lucern, Switzerland" },
    ].map((job, i) => (
      <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <img src={job.logo} alt={job.company} className="w-10 h-10 rounded-md object-cover border" />
          <div>
            <h4 className="font-medium text-gray-900">{job.title}</h4>
            <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-md">Full-Time</span>
          <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-md">Marketing</span>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-md">Design</span>
        </div>
      </div>
    ))}
  </div>
</section>


    </div>
  )

}