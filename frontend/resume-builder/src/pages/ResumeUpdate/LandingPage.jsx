import React, { useState, useEffect, useContext } from 'react';

import TEMP_IMG1 from "../../assets/templateimg4.webp";
import TEMP_IMG2 from "../../assets/templateimg5.webp";
import TEMP_IMG3 from "../../assets/templateimg7.webp";
import ProfileInfoCard from '../../components/Cards/ProfileInfoCard';
import { useNavigate } from 'react-router-dom';
import Login from '../Auth/Login';
import SignUp from '../Auth/SignUp';
import Modal from '../../components/Modal';
import { UserContext } from '../../context/userContext';

const LandingPage = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  // Carousel logic for hero images
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [TEMP_IMG1, TEMP_IMG2, TEMP_IMG3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = () => {
    if (!user) {
      setOpenAuthModal(true);
    } else {
      navigate("/dashboard");
    }
  };

  // Testimonials data
  const testimonials = [
    { name: "Ravann McMillan", time: "1 hour ago", title: "Best resume app Ever!…", content: "It was really simple and it's great because you tell them about yourself" },
    { name: "Chandla Carter", time: "10 hours ago", title: "legit", content: "It's absolutely legit, very useful. Thanks." },
    { name: "Celynne Buquoi, LPN", time: "1 day ago", title: "The resume builder was super …", content: "The resume builder was super easy to use and very thorough. I highly recommend." },
    { name: "lmbgmail.com", time: "2 days ago", title: "Great but expensive app", content: "Great but expensive app." },
    { name: "Kathy Simmons", time: "4 days ago", title: "So easy to use!", content: "I never thought creating a resume could be this easy and fun." },
    { name: "James Parker", time: "6 hours ago", title: "Professional Templates", content: "Loved the clean, professional templates. Got compliments from recruiters!" },
    { name: "Nina Dorsey", time: "3 days ago", title: "Highly Recommend", content: "Highly recommend for anyone looking to polish their resume fast." },
    { name: "Carlos Mendez", time: "8 hours ago", title: "Beginner Friendly", content: "Perfect for someone like me with no prior resume writing experience." },
    { name: "Sarah Lee", time: "5 days ago", title: "Great UI", content: "User interface is intuitive and responsive. I finished my resume in 10 mins." },
    { name: "Devon Rhodes", time: "1 day ago", title: "One-Click PDF Export", content: "Exported to PDF with one click — super convenient!" },
    { name: "Amy Gonzales", time: "7 days ago", title: "Saves Time", content: "This builder saved me hours of formatting hassle." },
    { name: "Mohammed Z.", time: "10 hours ago", title: "Excellent Customization", content: "I could customize every section to match my job goals." },
    { name: "Bianca T.", time: "3 hours ago", title: "Fast and Free", content: "It’s free and fast — what more can you ask for?" },
    { name: "George H.", time: "2 days ago", title: "Very Helpful", content: "Helped me land my first job. Thanks Resume Builder!" },
    { name: "Monica R.", time: "11 hours ago", title: "Smart Builder", content: "Smart suggestions and tips while building. Very useful!" }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <div className='w-full min-h-full bg-white'>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <div className="text-xl font-bold text-black">Resume Builder</div>
          {user ? (
            <ProfileInfoCard />
          ) : (
            <button
              className="bg-purple-100 text-sm font-semibold text-black px-7 py-2.5 rounded-lg hover:bg-gray-800 hover:text-white transition-colors cursor-pointer"
              onClick={() => setOpenAuthModal(true)}
            >
              Login/Sign Up
            </button>
          )}
        </header>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 pr-4 mb-8 md:mb-0">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Build Your{" "}
              <span className="text-transparent bg-clip-text bg-[radial-gradient(circle,_#7182ff_0%,_#3cff52_100%)] bg-[length:200%_200%] animate-text-shine">
                Resume Effortlessly!
              </span>
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Craft a mesmerizing resume in minutes with our smart and intuitive resume builder.
            </p>
            <button
              className="bg-black text-sm font-semibold text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
              onClick={handleCTA}
            >
              Get Started
            </button>
          </div>

          {/* Image Carousel */}
          <div className="w-full md:w-1/2 relative h-[600px] md:h-[800px]">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Carousel ${index}`}
                className={`absolute inset-0 w-full h-full object-cover rounded-lg transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <section className="mt-5">
          <h2 className="text-2xl font-bold text-center mb-12">
            Features That Make You Shine!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Easy Editing",
                desc: "Update your resume section with live preview and instant formatting.",
                details: "Make real-time changes with instant preview so you always see exactly how your resume will look."
              },
              {
                title: "Beautiful Templates",
                desc: "Choose from modern, professional templates that are easy to customize.",
                details: "Select from a curated set of templates designed by experts to impress recruiters instantly."
              },
              {
                title: "One-Click Export",
                desc: "Download your resume instantly as a high-quality PDF with one click.",
                details: "Export your resume to PDF in one click without losing formatting — perfect for quick job applications."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden transform hover:scale-105"
              >
                <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>

                {/* Extra info on hover */}
                <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-300 ease-in-out overflow-hidden mt-3">
                  <p className="text-gray-700 text-sm">{feature.details}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Testimonials Section */}
      <section className="mt-20 px-6 md:px-16">
        <h2 className="text-4xl font-bold text-center mb-10">
          What users say about Resume Builder
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() =>
              setCurrentTestimonial((prev) =>
                prev > 0 ? prev - 1 : testimonials.length - 3
              )
            }
            className="absolute -left-6 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-purple-200 transition"
          >
            ◀
          </button>

          {/* Testimonials Wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500"
              style={{
                transform: `translateX(-${currentTestimonial * (100 / 3)}%)`,
              }}
            >
              {testimonials.map((review, idx) => (
                <div
                  key={idx}
                  className="w-full md:w-1/3 flex-shrink-0 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border hover:border-purple-300 transform hover:scale-105 bg-white"
                >
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="green"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-green-500"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11.48 3.499a.75.75 0 011.04 0l2.408 2.447 3.392.497a.75.75 0 01.416 1.28l-2.454 2.395.58 3.378a.75.75 0 01-1.088.791L12 13.347l-3.034 1.59a.75.75 0 01-1.088-.79l.58-3.38-2.455-2.394a.75.75 0 01.416-1.28l3.392-.496 2.408-2.448z"
                        />
                      </svg>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{review.title}</h3>
                  <p className="text-gray-700 text-lg mb-4">{review.content}</p>
                  <div className="text-sm md:text-base text-gray-600">
                    <span className="font-semibold">{review.name}</span>, {review.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={() =>
              setCurrentTestimonial((prev) =>
                prev < testimonials.length - 3 ? prev + 1 : 0
              )
            }
            className="absolute -right-6 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-purple-200 transition"
          >
            ▶
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-400 via-pink-300 to-yellow-300 text-gray-900 mt-10 pt-12 pb-8 px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-base md:text-lg">
          {/* Logo + Rating */}
          <div>
            <h2 className="text-3xl font-extrabold text-black mb-4">Resume Builder</h2>
            <p className="text-gray-700 mb-4 text-lg">Helping you shine with professional resumes.</p>
            <div className="flex space-x-1 text-green-700 mb-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" fill="green" viewBox="0 0 24 24" className="w-6 h-6">
                  <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.402 8.175L12 18.896 4.664 23.167l1.402-8.175L.132 9.21l8.2-1.192L12 .587z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-700 text-lg mt-1">TrustScore 4.3 | 1,098 reviews</p>
          </div>

          {/* Build Your Resume */}
          <div>
            <h3 className="font-bold text-xl mb-4">Build Your Resume</h3>
            <ul className="space-y-3 text-gray-700 text-lg">
              {["AI Resume Builder", "Basic Resume Examples", "Resume Templates", "Resume Builder App", "Cover Letter Builder"].map((item, i) => (
                <li key={i} className="transition duration-300 hover:text-purple-800 hover:translate-x-1 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Career Resources */}
          <div>
            <h3 className="font-bold text-xl mb-4">Career Resources</h3>
            <ul className="space-y-3 text-gray-700 text-lg">
              {["How To Make a Resume", "Resume Summary Tips", "Best Resume Formats", "Best Fonts for Resume", "List References on Resume"].map((item, i) => (
                <li key={i} className="transition duration-300 hover:text-purple-800 hover:translate-x-1 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* About Section */}
          <div>
            <h3 className="font-bold text-xl mb-4">About Resume Builder</h3>
            <ul className="space-y-3 text-gray-700 text-lg">
              {["About Us", "Contact", "Privacy Policy", "Terms of Service", "Accessibility"].map((item, i) => (
                <li key={i} className="transition duration-300 hover:text-purple-800 hover:translate-x-1 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Socials and Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-lg text-gray-800 border-t border-gray-400 pt-6">
          <div className="flex space-x-5 text-3xl mb-4 md:mb-0">
            <a href="#" aria-label="LinkedIn" className="hover:text-purple-700"><i className="fab fa-linkedin"></i></a>
            <a href="#" aria-label="Twitter" className="hover:text-purple-700"><i className="fab fa-x-twitter"></i></a>
            <a href="#" aria-label="Instagram" className="hover:text-purple-700"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="TikTok" className="hover:text-purple-700"><i className="fab fa-tiktok"></i></a>
            <a href="#" aria-label="Facebook" className="hover:text-purple-700"><i className="fab fa-facebook"></i></a>
          </div>
          <p className="text-lg">© 2025, Bold Limited. All rights reserved.</p>
        </div>
      </footer>

      {/* Auth Modal */}
      <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage("login");
        }}
        hideHeader
      >
        <div>
          {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === "signup" && <SignUp setCurrentPage={setCurrentPage} />}
        </div>
      </Modal>
    </div>
  );
};

export default LandingPage;
