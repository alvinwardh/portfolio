import {
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesColumn,
  CircleCheck,
  Clapperboard,
  Coffee,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Plus,
  Rocket,
  User,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Contacts } from "@/components/contacts";
import { Details } from "@/components/details";
import { Dots } from "@/components/dots";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LanguageBars } from "@/components/languages";
import { Popup } from "@/components/popup";
import { Rich } from "@/components/rich";
import { Wheel } from "@/components/wheel";
import { caseStudies } from "@/content/case-studies";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const tints = ["tint-blue", "tint-warm", "tint-teal"];
const projectIcons = [Workflow, ChartNoAxesColumn, Clapperboard];

function Heading({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2>
      <Icon size={22} className="text-accent" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function Home() {
  const { education } = profile;
  return (
    <>
      <Dots className="fixed inset-0 -z-10 h-lvh w-full" />
      <Header />
      <div className="home">
        <aside className="sidebar">
          <div id="hero" className="hero">
            <Dots onBlue className="absolute inset-0 -z-10 h-full w-full" />
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              width={800}
              height={800}
              sizes="120px"
              preload
              className="hero-photo"
            />
            <div>
              <p className="text-[23px] leading-tight font-semibold text-balance">{profile.name}</p>
              <p className="mt-1.5 leading-snug font-medium text-[#c9d4ff]">
                {profile.role[0]}
                <br />
                {profile.role[1]}
              </p>
            </div>
            <div className="hero-facts">
              <p className="flex items-center gap-1.5 text-[15px]">
                <MapPin size={16} aria-hidden="true" />
                {profile.location}
              </p>
              <ul className="flex gap-x-3 text-[14px] whitespace-nowrap">
                {profile.stats.map((stat) => (
                  <li key={stat.label}>
                    <strong className="font-semibold">{stat.value}</strong> {stat.label}
                  </li>
                ))}
              </ul>
              <ul className="hero-tags">
                {profile.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="sidebar-details">
            <h2 className="sidebar-title">
              <Mail size={18} className="text-accent" aria-hidden="true" />
              Contact
            </h2>
            <Contacts />
            <h2 className="sidebar-title mt-4">
              <User size={18} className="text-accent" aria-hidden="true" />
              About
            </h2>
            <p className="text-[15px] leading-normal">{profile.about}</p>
            <h2 className="sidebar-title mt-4">
              <Languages size={18} className="text-accent" aria-hidden="true" />
              Languages
            </h2>
            <LanguageBars />
          </div>
        </aside>

        <main>
          <div className="intro">
            <h1>
              <span className="stop text-muted">{profile.headline[0]}</span>{" "}
              <span className="stop stop-now">{profile.headline[1]}</span>
            </h1>
            <p className="stop stop-next">
              <Coffee size={18} className="stop-icon" aria-hidden="true" />
              Got an idea you want to think through?{" "}
              <a href="#contact" className="font-medium text-accent underline underline-offset-4">
                {profile.cta.title}
              </a>
            </p>
          </div>

          <section id="case-studies" className="section">
            <Heading icon={BookOpen}>Case studies</Heading>
            <div className="cards">
              {caseStudies.map((study, i) => (
                <Popup
                  key={study.slug}
                  label={`${study.figure} ${study.title}`}
                  className={`study ${tints[i]}`}
                  card={
                    <>
                      <span className="study-figure">{study.figure}</span>
                      <span className="min-w-0">
                        <span className="block leading-snug font-semibold">{study.title}</span>
                        <span className="mt-1 block text-sm">{study.context}</span>
                      </span>
                      <Plus size={20} className="study-open" aria-hidden="true" />
                    </>
                  }
                >
                  <Details figure={study.figure} title={study.title} meta={[study.context, study.role]} tint={tints[i]} content={study} />
                </Popup>
              ))}
            </div>
          </section>

          <section id="about" className="section min-[861px]:hidden">
            <Heading icon={User}>About</Heading>
            <p className="panel">{profile.about}</p>
          </section>

          <section id="experience" className="section">
            <Heading icon={BriefcaseBusiness}>Experience</Heading>
            <ol className="panel">
              {experience.map((role) => (
                <li key={role.company + role.period} className="timeline-item">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div>
                      <h3 className="text-lg leading-snug font-semibold">{role.title}</h3>
                      <p className="font-medium text-accent">
                        {role.company}
                        {role.place && ` · ${role.place}`}
                      </p>
                    </div>
                    <p className={`period ${role.current ? "period-current" : ""}`}>{role.period}</p>
                  </div>
                  <p className="mt-3">
                    <Rich text={role.summary} />
                  </p>
                  {role.points && (
                    <>
                      <h4 className="mt-4 mb-2 font-medium text-muted">
                        {role.current ? "What I lead" : "Key achievements"}
                      </h4>
                      <ul className="space-y-2">
                        {role.points.map((point) => (
                          <li key={point} className="flex gap-2.5">
                            <CircleCheck size={18} className="mt-[3px] shrink-0 text-accent" aria-hidden="true" />
                            <span>
                              <Rich text={point} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  <h4 className="mt-4 mb-2 font-medium text-muted">Tools and skills</h4>
                  <ul className="chips">
                    {role.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section id="projects" className="section">
            <Heading icon={Rocket}>Projects</Heading>
            <div className="cards">
              {projects.map((project, i) => {
                const Icon = projectIcons[i % projectIcons.length];
                const tint = tints[i % tints.length];
                const card = (
                  <>
                    <span className={`project-icon ${tint}`}>
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="block leading-snug font-semibold">{project.title}</span>
                    <span className="block text-[15px] text-muted">{project.body}</span>
                    <span className="project-status">{project.details ? "View details" : "In progress"}</span>
                  </>
                );
                return project.details ? (
                  <Popup key={project.title} label={project.title} className="project" card={card}>
                    <Details title={project.title} tint={tint} content={project.details} />
                  </Popup>
                ) : (
                  <button key={project.title} type="button" aria-disabled="true" className="project">
                    {card}
                  </button>
                );
              })}
            </div>
          </section>

          <section id="skills" className="section">
            <Heading icon={Wrench}>Skills</Heading>
            <dl className="panel space-y-5">
              {profile.skills.map((skill) => (
                <div key={skill.group} className="grid gap-2 min-[861px]:grid-cols-[180px_1fr]">
                  <dt className="font-semibold">{skill.group}</dt>
                  <dd>
                    <ul className="chips">
                      {skill.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="education" className="section">
            <Heading icon={GraduationCap}>Education</Heading>
            <div className="panel">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{education.degree}</h3>
                  <p className="font-medium text-accent">{education.school}</p>
                </div>
                <p className="period">{education.years}</p>
              </div>
              <ul className="mt-3 space-y-2">
                {education.notes.map((note) => (
                  <li key={note} className="flex gap-2.5">
                    <CircleCheck size={18} className="mt-[3px] shrink-0 text-accent" aria-hidden="true" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="languages" className="section min-[861px]:hidden">
            <Heading icon={Languages}>Languages</Heading>
            <div className="panel">
              <LanguageBars />
            </div>
          </section>
        </main>
      </div>
      <Footer />
      <Wheel />
    </>
  );
}
