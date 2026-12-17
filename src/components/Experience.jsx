import Reveal from "./Reveal";

const experiences = [
  {
    role: "Programmer (Full Stack)",
    company: "Bookengine Dot Com (Thailand) Co., Ltd.",
    date: "Nov 2025 – Present",
    current: true,
    description: [
      "Develop and maintain features for an enterprise ERP system across six business modules",
      "Build frontend screens and reusable components with Angular and TypeScript",
      "Implement backend services, business logic, and RESTful APIs with Nest.js",
      "Write SQL queries and manage relational data in PostgreSQL",
      "Collaborate with senior developers to clarify requirements, fix bugs, and improve existing features",
    ],
    tech: ["Angular", "TypeScript", "Nest.js", "PostgreSQL", "RESTful API"],
  },
  {
    role: "Programmer Intern",
    company: "Phuket Innovative Development Co., Ltd.",
    date: "Apr 2023 – Jun 2023",
    description: [
      "Built responsive business websites with React.js, with 10+ content sections",
      "Added multilingual support with dynamic language switching",
      "Made layouts work smoothly on desktop, tablet, and mobile",
    ],
    tech: ["React.js", "JavaScript", "HTML", "SCSS"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="lg:min-h-screen py-14 sm:py-16 xl:pt-24 bg-white"
    >
      <div className="px-6 sm:px-0 sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold text-center py-2 xl:py-4 mb-4 sm:mb-6 lg:mb-8 xl:mb-14">
          EXPERIENCE
        </h2>

        <ol className="relative space-y-10 sm:space-y-14">
          <span
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-0.5 bg-gray-200"
          ></span>
          {experiences.map((exp, idx) => (
            <Reveal
              as="li"
              key={idx}
              delay={idx * 120}
              className="relative pl-8 sm:pl-12 lg:pl-14"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-full border-4 border-white ring-2 ${
                  exp.current
                    ? "bg-secondary ring-secondary"
                    : "bg-primary ring-primary"
                }`}
              ></span>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
                <div>
                  <h3 className="flex flex-wrap items-center gap-2 text-base sm:text-lg xl:text-xl font-bold">
                    {exp.role}
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-0.5 rounded-full">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                        Current
                      </span>
                    )}
                  </h3>
                  <p className="text-sm lg:text-base font-semibold text-primary">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm lg:text-base text-gray-500">
                  {exp.date}
                </span>
              </div>

              <ul className="text-sm sm:text-base xl:text-lg text-gray-700 lg:leading-relaxed mb-3 lg:mb-4 space-y-1">
                {exp.description.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-sm xl:text-base text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
