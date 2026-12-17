import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import Slider from "react-slick";
import Reveal from "./Reveal";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import auto1 from "../assets/projects/auto-service/Home.webp";
import auto2 from "../assets/projects/auto-service/History.webp";
import auto3 from "../assets/projects/auto-service/Report.webp";

const Projects = () => {
  const projectData = [
    {
      id: 1,
      label: "Final Year Project · Prince of Songkla University",
      title: "Auto Service Management System",
      description:
        "A full-stack web application that helps auto service businesses manage their daily work, with automatic repair-status updates to customers through LINE.",
      highlights: [
        "Built with the MERN stack",
        "LINE Messaging API for real-time customer notifications",
        "Designed in Figma, responsive on desktop and tablet",
      ],
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "LINE Messaging API",
      ],
      images: [auto1, auto2, auto3],
      link: "/projects/auto-service",
      github: "https://github.com/ZulfaBueraheng/AutoService-MERN-stack",
    },
  ];

  const CustomPrevArrow = ({ onClick }) => (
    <button
      className="absolute left-2 top-1/2 z-10 transform -translate-y-1/2 p-1 bg-white rounded-full shadow 
            cursor-pointer transition-colors duration-300 hover:bg-secondary hover:text-white"
      onClick={onClick}
      aria-label="Previous Slide"
    >
      <ChevronLeft size={20} />
    </button>
  );

  const CustomNextArrow = ({ onClick }) => (
    <button
      className="absolute right-2 top-1/2 z-10 transform -translate-y-1/2 p-1 bg-white rounded-full shadow 
            cursor-pointer transition-colors duration-300 hover:bg-secondary hover:text-white"
      onClick={onClick}
      aria-label="Next Slide"
    >
      <ChevronRight size={20} />
    </button>
  );

  const ProjectCarousel = ({ images, title }) => {
    const sliderRef = useRef(null);

    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      autoplay: false,
      autoplaySpeed: 1200,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      prevArrow: <CustomPrevArrow />,
      nextArrow: <CustomNextArrow />,
    };

    return (
      <div
        onMouseEnter={() => sliderRef.current?.slickPlay()}
        onMouseLeave={() => sliderRef.current?.slickPause()}
      >
        <Slider ref={sliderRef} {...settings}>
          {images.map((img, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 aspect-ratio rounded-lg"
            >
              <img
                src={img}
                alt={`${title} image ${index + 1}`}
                loading="lazy"
                className="h-auto max-w-full object-contain object-center"
              />
            </div>
          ))}
        </Slider>
      </div>
    );
  };

  return (
    <section id="projects">
      <div className="h-auto py-24 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold text-white text-center mb-6 sm:mb-12">
            PROJECTS
          </h1>
          <div className="space-y-8 lg:space-y-10">
            {projectData.map((project) => (
              <Reveal key={project.id}>
              <article
                className="grid grid-cols-1 md:grid-cols-5 bg-white rounded-2xl overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-2xl"
              >
                <div className="min-w-0 md:col-span-3 bg-gray-50 pt-4 md:py-6">
                  <ProjectCarousel
                    images={project.images}
                    title={project.title}
                  />
                </div>

                <div className="md:col-span-2 flex flex-col px-5 py-6 sm:px-8 sm:py-8">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-secondary mb-2">
                    {project.label}
                  </p>
                  <h3 className="text-lg sm:text-xl xl:text-2xl font-bold text-gray-800 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <ul className="text-sm text-gray-600 space-y-1 mb-5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-secondary">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs sm:text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium px-5 py-2 text-white bg-accent rounded-full transition-colors duration-300 hover:bg-secondary"
                    >
                      Project Detail
                      <ArrowRight size={18} />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium px-5 py-2 text-accent border-2 border-accent rounded-full transition-colors duration-300 hover:bg-accent hover:text-white"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
