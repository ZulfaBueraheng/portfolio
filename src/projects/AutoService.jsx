import { HashLink } from "react-router-hash-link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ArrowBigLeftDash, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeImage from "../assets/projects/auto-service/Home.webp";
import RepairImage from "../assets/projects/auto-service/History.webp";
import ReportImage from "../assets/projects/auto-service/Report.webp";

const AutoService = () => {
  const images = [HomeImage, RepairImage, ReportImage];

  const CustomPrevArrow = ({ onClick }) => (
    <button
      className="hidden sm:flex absolute z-10 -left-6 top-1/2 transform -translate-y-1/2 bg-accent text-white rounded-full shadow p-1 
               hover:bg-secondary hover:text-white cursor-pointer transition-colors duration-300"
      onClick={onClick}
      aria-label="Previous Slide"
    >
      <ChevronLeft size={22} />
    </button>
  );

  const CustomNextArrow = ({ onClick }) => (
    <button
      className="hidden sm:flex absolute z-10 -right-6 top-1/2 transform -translate-y-1/2 bg-accent text-white rounded-full shadow p-1 
               hover:bg-secondary hover:text-white cursor-pointer transition-colors duration-300"
      onClick={onClick}
      aria-label="Next Slide"
    >
      <ChevronRight size={22} />
    </button>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: true,
  };

  return (
    <>
    <Navbar />
    <div
      className="pt-10 sm:pt-11 lg:pt-12 pb-15"
      style={{
        backgroundColor: "#e9ebed",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 304 304' width='304' height='304'%3E%3Cpath fill='%23dcdfe3' fill-opacity='0.57' d='M44.1 224a5 5 0 1 1 0 2H0v-2h44.1zm160 48a5 5 0 1 1 0 2H82v-2h122.1zm57.8-46a5 5 0 1 1 0-2H304v2h-42.1zm0 16a5 5 0 1 1 0-2H304v2h-42.1zm6.2-114a5 5 0 1 1 0 2h-86.2a5 5 0 1 1 0-2h86.2zm-256-48a5 5 0 1 1 0 2H0v-2h12.1zm185.8 34a5 5 0 1 1 0-2h86.2a5 5 0 1 1 0 2h-86.2zM258 12.1a5 5 0 1 1-2 0V0h2v12.1zm-64 208a5 5 0 1 1-2 0v-54.2a5 5 0 1 1 2 0v54.2zm48-198.2V80h62v2h-64V21.9a5 5 0 1 1 2 0zm16 16V64h46v2h-48V37.9a5 5 0 1 1 2 0zm-128 96V208h16v12.1a5 5 0 1 1-2 0V210h-16v-76.1a5 5 0 1 1 2 0zm-5.9-21.9a5 5 0 1 1 0 2H114v48H85.9a5 5 0 1 1 0-2H112v-48h12.1zm-6.2 130a5 5 0 1 1 0-2H176v-74.1a5 5 0 1 1 2 0V242h-60.1zm-16-64a5 5 0 1 1 0-2H114v48h10.1a5 5 0 1 1 0 2H112v-48h-10.1zM66 284.1a5 5 0 1 1-2 0V274H50v30h-2v-32h18v12.1zM236.1 176a5 5 0 1 1 0 2H226v94h48v32h-2v-30h-48v-98h12.1zm25.8-30a5 5 0 1 1 0-2H274v44.1a5 5 0 1 1-2 0V146h-10.1zm-64 96a5 5 0 1 1 0-2H208v-80h16v-14h-42.1a5 5 0 1 1 0-2H226v18h-16v80h-12.1zm86.2-210a5 5 0 1 1 0 2H272V0h2v32h10.1zM98 101.9V146H53.9a5 5 0 1 1 0-2H96v-42.1a5 5 0 1 1 2 0zM53.9 34a5 5 0 1 1 0-2H80V0h2v34H53.9zm60.1 3.9V66H82v64H69.9a5 5 0 1 1 0-2H80V64h32V37.9a5 5 0 1 1 2 0zM101.9 82a5 5 0 1 1 0-2H128V37.9a5 5 0 1 1 2 0V82h-28.1zm16-64a5 5 0 1 1 0-2H146v44.1a5 5 0 1 1-2 0V18h-26.1zm102.2 270a5 5 0 1 1 0 2H98v14h-2v-16h124.1zM242 149.9V160h16v34h-16v62h48v48h-2v-46h-48v-66h16v-30h-16v-12.1a5 5 0 1 1 2 0zM53.9 18a5 5 0 1 1 0-2H64V2H48V0h18v18H53.9zm112 32a5 5 0 1 1 0-2H192V0h50v2h-48v48h-28.1zm-48-48a5 5 0 0 1-9.8-2h2.07a3 3 0 1 0 5.66 0H178v34h-18V21.9a5 5 0 1 1 2 0V32h14V2h-58.1zm0 96a5 5 0 1 1 0-2H137l32-32h39V21.9a5 5 0 1 1 2 0V66h-40.17l-32 32H117.9zm28.1 90.1a5 5 0 1 1-2 0v-76.51L175.59 80H224V21.9a5 5 0 1 1 2 0V82h-49.59L146 112.41v75.69zm16 32a5 5 0 1 1-2 0v-99.51L184.59 96H300.1a5 5 0 0 1 3.9-3.9v2.07a3 3 0 0 0 0 5.66v2.07a5 5 0 0 1-3.9-3.9H185.41L162 121.41v98.69zm-144-64a5 5 0 1 1-2 0v-3.51l48-48V48h32V0h2v50H66v55.41l-48 48v2.69zM50 53.9v43.51l-48 48V208h26.1a5 5 0 1 1 0 2H0v-65.41l48-48V53.9a5 5 0 1 1 2 0zm-16 16V89.41l-34 34v-2.82l32-32V69.9a5 5 0 1 1 2 0zM12.1 32a5 5 0 1 1 0 2H9.41L0 43.41V40.6L8.59 32h3.51zm265.8 18a5 5 0 1 1 0-2h18.69l7.41-7.41v2.82L297.41 50H277.9zm-16 160a5 5 0 1 1 0-2H288v-71.41l16-16v2.82l-14 14V210h-28.1zm-208 32a5 5 0 1 1 0-2H64v-22.59L40.59 194H21.9a5 5 0 1 1 0-2H41.41L66 216.59V242H53.9zm150.2 14a5 5 0 1 1 0 2H96v-56.6L56.6 162H37.9a5 5 0 1 1 0-2h19.5L98 200.6V256h106.1zm-150.2 2a5 5 0 1 1 0-2H80v-46.59L48.59 178H21.9a5 5 0 1 1 0-2H49.41L82 208.59V258H53.9zM34 39.8v1.61L9.41 66H0v-2h8.59L32 40.59V0h2v39.8zM2 300.1a5 5 0 0 1 3.9 3.9H3.83A3 3 0 0 0 0 302.17V256h18v48h-2v-46H2v42.1zM34 241v63h-2v-62H0v-2h34v1zM17 18H0v-2h16V0h2v18h-1zm273-2h14v2h-16V0h2v16zm-32 273v15h-2v-14h-14v14h-2v-16h18v1zM0 92.1A5.02 5.02 0 0 1 6 97a5 5 0 0 1-6 4.9v-2.07a3 3 0 1 0 0-5.66V92.1zM80 272h2v32h-2v-32zm37.9 32h-2.07a3 3 0 0 0-5.66 0h-2.07a5 5 0 0 1 9.8 0zM5.9 0A5.02 5.02 0 0 1 0 5.9V3.83A3 3 0 0 0 3.83 0H5.9zm294.2 0h2.07A3 3 0 0 0 304 3.83V5.9a5 5 0 0 1-3.9-5.9zm3.9 300.1v2.07a3 3 0 0 0-1.83 1.83h-2.07a5 5 0 0 1 3.9-3.9zM97 100a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-48 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 96a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-144a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-96 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm96 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-32 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM49 36a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-32 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM33 68a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 240a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm80-176a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm112 176a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 180a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 84a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'%3E%3C/path%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
      }}
    >
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-1 md:py-2 xl:py-3 flex items-center justify-between">
          <HashLink
            smooth
            to="/#projects"
            className="text-black hover:text-secondary flex items-center gap-1 sm:gap-2 text-sm sm:text-base md:text-lg font-medium transition-all duration-200 hover:scale-105 transform"
          >
            <span className="text-base sm:text-lg md:text-xl"><ArrowBigLeftDash size={32} /></span>
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Back</span>
          </HashLink>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="">
          <div className="text-center text-accent max-w-6xl mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 leading-tight">
              Auto Service Management
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl opacity-90 max-w-2xl mx-auto px-4 sm:px-0">
              Web Application for Auto Repair Businesses
            </p>
          </div>
        </div>
        <div className="relative w-full max-w-7xl mx-auto mt-6 mb-10 px-0 sm:px-6">
          <Slider {...sliderSettings}>
            {images.map((img, index) => (
              <div key={index} className="px-2 sm:px-3 lg:px-4">
                <img
                  src={img}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-auto object-contain max-h-[300px] sm:max-h-[400px] md:max-h-[500px] lg:max-h-[600px] shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
              </div>
            ))}
          </Slider>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6 xl:p-8">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-4 text-gray-800">
                Project Overview
              </h3>
              <p className=" text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
                A full-stack web application that helps auto service businesses
                manage their daily work. Shops can record repairs, look up a
                customer's repair history, and generate summary reports.
                Customers get automatic repair-status updates through LINE, so
                they always know when their car is ready.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Duration</h4>
                  <p className="text-gray-600 text-sm sm:text-base">July 2023 - March 2024</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Institution
                  </h4>
                  <p className="text-gray-600 text-sm sm:text-base ">Prince of Songkla University</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6 xl:p-8">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-6 text-gray-800">
                Key Features
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Repair Data Management
                      </h4>
                      <p className="text-gray-600 text-sm sm:text-base">
                        Complete system for recording and tracking all repair
                        activities
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Customer Notifications
                      </h4>
                      <p className="text-gray-600 text-sm sm:text-base">
                        Automated LINE messaging for repair status updates
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Repair History
                      </h4>
                      <p className="text-gray-600 text-sm sm:text-base">
                        Comprehensive access to all past repair records
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Report Generation
                      </h4>
                      <p className="text-gray-600 text-sm sm:text-base">
                        Detailed summary reports for business insights
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6 xl:p-8">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-6 text-gray-800">
                Team & Collaboration
              </h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Team Composition
                  </h4>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base">
                    Collaborated with one team member to develop this
                    comprehensive auto service management system. The project
                    required close coordination between frontend and backend
                    development, as well as UI/UX design implementation.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Development Approach
                  </h4>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base">
                    Utilized agile development methodology with regular code
                    reviews and collaborative problem-solving sessions.
                    Implemented version control using Git for seamless code
                    integration and project management.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="text-gray-600 space-y-2 text-sm sm:text-base">
                    <li>
                      • Full-stack development and system architecture design
                    </li>
                    <li>• API integration and database schema optimization</li>
                    <li>
                      • Responsive UI implementation and user experience design
                    </li>
                    <li>
                      • LINE Messaging API integration for customer
                      notifications
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6 xl:p-8">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-6 text-gray-800">
                Technical Implementation
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Frontend Development
                  </h4>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base">
                    Built with React.js to create a dynamic and responsive user
                    interface. Implemented Material UI and Bootstrap for
                    consistent design patterns and enhanced user experience
                    across all devices.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Backend Architecture
                  </h4>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base">
                    Developed using Node.js and Express.js for robust
                    server-side operations. MongoDB serves as the database
                    solution for flexible data storage and retrieval.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-1 lg:mb-3">
                    Integration & Notifications
                  </h4>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base">
                    Integrated LINE Messaging API to provide real-time
                    notifications to customers about their vehicle repair
                    status, ensuring transparent communication throughout the
                    service process.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-4 text-gray-800">
                Technologies Used
              </h3>
              <div className="space-y-4 ">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Frontend</h4>
                  <div className="flex flex-wrap gap-2 ">
                    <span className=" bg-secondary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      React.js
                    </span>
                    <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      JavaScript
                    </span>
                    <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      HTML
                    </span>
                    <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      SCSS
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Backend</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      Node.js
                    </span>
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      Express.js
                    </span>
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      MongoDB
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">UI/UX</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#6D5C55] text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      Material UI
                    </span>
                    <span className="bg-[#6D5C55] text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      Bootstrap
                    </span>
                    <span className="bg-[#6D5C55] text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      Figma
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Integration
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm lg:text-base">
                      LINE Messaging API
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 lg:p-6 text-sm sm:text-base">
              <h3 className="text-base sm:text-lg xl:text-xl font-bold mb-4 text-gray-800">
                Project Highlights
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-semibold">8 months</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Team Size</span>
                  <span className="font-semibold">2 Members</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Type</span>
                  <span className="font-semibold">Full-Stack Web App</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Responsive</span>
                  <span className="font-semibold text-green-600">✓ Yes</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Source Code</span>
                  <a
                    href="https://github.com/ZulfaBueraheng/AutoService-MERN-stack"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:text-secondary transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default AutoService;
