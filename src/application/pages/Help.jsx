import axios from "axios";
import { Mail, Phone, MessageSquare, HelpCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function Help() {
  const [emailUser , setEmailUser] = useState([])
  const params = useParams()
  useEffect(()=>{
    axios.get(`http://localhost:5000/users/${params.id}`)
    .then((res) =>{setEmailUser(res.data)})
},[params.id])
console.log("emailUser", emailUser)
  return (
    <div className="min-h-screen bg-gray-50  px-6 md:px-16">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-[#635BFF] mb-6">
          Need Help or Support?
        </h1>
        <p className="text-gray-600 text-center mb-10">
          Whether you’re a <span className="font-semibold text-gray-800">Company</span> 
          looking to post jobs or a <span className="font-semibold text-gray-800">Job Seeker</span> 
          applying for positions — we’re here to help you!
        </p>

        {/* FAQs */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <HelpCircle className="text-[#635BFF]" /> Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-medium text-gray-800">💼 How can a company post a job?</p>
              <p className="text-gray-600 text-sm">
                Go to your company dashboard, click “Add Job”, fill in the job details, 
                and publish it instantly.
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-medium text-gray-800">👤 How do I apply for a job?</p>
              <p className="text-gray-600 text-sm">
                Visit the job details page and click “Apply Now”. Complete the form and upload 
                your CV — that’s it!
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-medium text-gray-800">🔐 I forgot my password, what can I do?</p>
              <p className="text-gray-600 text-sm">
                Click on “Forgot Password” from the login page and follow the instructions 
                to reset your password.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <MessageSquare className="text-[#635BFF]" /> Contact Support
          </h2>
          <p className="text-gray-600 mb-4">
            Still need help? You can reach our support team anytime:
          </p>
       
    <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Mail className="text-[#635BFF]" />
              <span className="text-link font-semibold">{emailUser.email}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-[#635BFF]" />
              <span className="text-link font-semibold">+20 111 120 8422</span>
            </li>
          </ul>
      
        </section>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Our team is available <strong>24/7</strong> to assist you with any issue.
          </p>
        </div>
      </div>
    </div>
  );
}

