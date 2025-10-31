import { RiFacebookFill } from 'react-icons/ri';
import logo from '../assets/images/jobify.svg';
import { IoLogoInstagram } from 'react-icons/io';
import {FaTwitter } from 'react-icons/fa';
import { LiaLinkedinIn } from 'react-icons/lia';
import { BsWhatsapp } from 'react-icons/bs';
export default function Footer() {
  return (
    <section className='container mx-auto mt-20 px-2'>
    {/* <div className='fixed bottom-0 w-400'> */}
    <div className='flex flex-row max-[1130px]:flex-wrap max-[1130px]:flex-col max-[1130px]:justify-around justify-between items-start border-t-1 border-b-1 pb-10 max-[1040px]:pl-6 border-gray-100/20'>
        <div className='w-2/4 sm:w-1/4 mt-11'>
            <a href='/'><img src={logo} alt="Logo" className="w-35"></img></a>
            <p className='sm:w-80 w-70 pr-7 my-5 mt-10 text-[1.2rem] font-bold opacity-60 font-[Epilogue]' style={{color:"#D6DDEB"}}>Great platform for the job seeker that passionate about startups. Find your dream job easier.</p>
        </div>

        <div>
                <h3 className='w-1/4 text-xl font-bold mt-11 my-4 pl-2'>About</h3>
            <ul> 
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'> <a href='/'>Companies</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'> <a href='/'>Pricing</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'> <a href='/'>Terms</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'> <a href='/'>Advice</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'> <a href='/'>Privacy Policy</a> </li>
            </ul>
        </div>

        <div>
                <h3 className='w-1/4 text-xl font-bold mt-11 my-4 pl-2'>Resources</h3>
            <ul>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'><a href='/'>Help Docs</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'><a href='/'>Guide</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'><a href='/'>Updates</a></li>
                <li className='text-[1.1rem] opacity-70 p-2 font-[Epilogue] hover:text-toggle'><a href='/'>Contact Us</a></li>
            </ul>
        </div>

        <div className='w-1/4 mt-11'>
            <h3 className='text-[1.1rem] font-bold w-70'>Get job notifications</h3>
            <p className='sm:w-70 w-65 pr-7 my-5 mt-10 text-[1.2rem] font-bold opacity-60 font-[Epilogue]' style={{color:"#D6DDEB"}}>The latest job news, articles, sent to your inbox weekly.</p>
            <div className='flex flex-row max-[1589px]:flex-col max-[1589px]:items-start justify-start items-center mt-10'>
                <input type='email' placeholder='Email Address' className='p-2.5 w-60 text-[1.1rem] px-8 bg-white text-black font-medium me-2' />
                <button className='btn text-white text-[1rem] bg-link p-5 py-6 border-white hover:bg-toggle px-8 font-bold max-[1589px]:mt-2'>Subscribe</button>
            </div>
        </div>
</div>
<div className='flex flex-col sm:flex-row justify-between items-center'>
    <h3 className='py-5 text-[1.1rem] font-bold opacity-60'>2025 @ jobify. All rights reserved</h3>
    <div className='flex items-center justify-center pb-8 sm:pb-0'>
    <a href='/'><RiFacebookFill color='white' size={35} className='bg-link hover:bg-toggle p-2 me-3 rounded-4xl'/></a>
    <a href='/'><IoLogoInstagram color='white' size={35} className='bg-link hover:bg-toggle p-2 me-3 rounded-4xl'/></a>
    <a href='/'><BsWhatsapp color='white' size={35} className='bg-link hover:bg-toggle p-2 me-3 rounded-4xl'/></a>
    <a href='/'><LiaLinkedinIn color='white' size={35} className='bg-link hover:bg-toggle p-2 me-3 rounded-4xl'/></a>
    <a href='/'><FaTwitter color='white' size={35} className='bg-link hover:bg-toggle p-2 me-3 rounded-4xl'/></a>
    </div>
</div>
    </section>
  )
}
