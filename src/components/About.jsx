import {
  SiAngular,
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLine,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { MonitorSmartphone, Network } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Frontend Skills",
    color:
      "bg-secondary dark:bg-secondary/15 dark:text-[#f4c2c3] dark:ring-1 dark:ring-secondary/40",
    skills: [
      { name: "Angular", icon: SiAngular },
      { name: "React.js", icon: SiReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "React Native", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "SCSS", icon: SiSass },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Material UI", icon: SiMui },
      { name: "Responsive Design", icon: MonitorSmartphone },
    ],
  },
  {
    title: "Backend Skills",
    color:
      "bg-primary dark:bg-primary/25 dark:text-[#c3d6ec] dark:ring-1 dark:ring-primary/60",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Nest.js", icon: SiNestjs },
      { name: "Express.js", icon: SiExpress },
      { name: "RESTful API", icon: Network },
    ],
  },
  {
    title: "Database",
    color:
      "bg-accent dark:bg-slate-400/15 dark:text-slate-200 dark:ring-1 dark:ring-slate-400/40",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Tools & Others",
    color:
      "bg-[#6D5C55] dark:bg-[#a08a80]/15 dark:text-[#e6d6cf] dark:ring-1 dark:ring-[#a08a80]/40",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Figma", icon: SiFigma },
      { name: "LINE Messaging API", icon: SiLine },
    ],
  },
];

const stats = [
  { value: "1+", label: "Years of professional experience" },
  { value: "6", label: "ERP modules worked on" },
  { value: "20+", label: "Technologies & tools" },
];

const About = () => {
  return (
    <section
      id="about"
      className="lg:min-h-screen py-14 sm:py-16 lg:pt-20 px-10 sm:px-15 md:px-12 lg:px-15 xl:px-8 bg-surface-alt"
    >
      <div className="max-w-6xl mx-auto text-center">
        <SectionHeading
          title="ABOUT ME"
          subtitle="Here you will find more information about me, what I do, and my current skills mostly in terms of programming and technology."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 lg:gap-10 text-left">
          <Reveal className="text-sm sm:text-base xl:text-lg text-body leading-relaxed">
            <p className="mb-2 sm:mb-3 lg:mb-6">
              I’m a Full Stack Developer who enjoys turning complex problems
              into simple, intuitive solutions. I currently work on an
              enterprise ERP system covering six business modules: Inventory,
              Accounts Receivable, Asset Management, Manufacturing, Purchasing,
              and Warehouse Management. I build frontend screens with Angular
              and TypeScript, develop backend services and RESTful APIs with
              Nest.js, and work with PostgreSQL databases.
            </p>

            <p className="mb-2 sm:mb-3 lg:mb-6">
              I take pride in delivering applications that are not only
              functional but also user-centric and reliable. I enjoy exploring
              new technologies and constantly challenge myself to improve, both
              in code and in the way I think about product design and user
              experience. I believe great software is built through
              collaboration, continuous learning, and attention to detail.
            </p>

            <p className="mb-2 sm:mb-3 lg:mb-6">
              I’m open to job opportunities where I can contribute, learn, and
              grow. If you have a good opportunity that matches my skills and
              experience, please don’t hesitate to contact me.
            </p>

            <dl className="grid grid-cols-3 gap-3 sm:gap-4 mt-4 lg:mt-2 text-center">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-surface rounded-xl shadow-sm px-2 py-3 sm:py-4"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl sm:text-3xl xl:text-4xl font-bold text-brand">
                    {stat.value}
                  </dd>
                  <dd className="text-xs sm:text-sm text-muted mt-1 leading-snug">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal
            delay={150}
            className="md:pl-10 lg:pl-0 space-y-6 lg:space-y-8"
          >
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-base xl:text-lg font-semibold mb-2 xl:mb-3">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm text-white px-3 py-1 rounded-full ${group.color}`}
                    >
                      <skill.icon aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
