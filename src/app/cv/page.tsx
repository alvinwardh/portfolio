import type { Metadata } from "next";
import { Rich } from "@/components/rich";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";

// Print layout. `npm run cv` turns this page into public/Alvin-Wardhana-Utama-CV.pdf.
export const metadata: Metadata = { title: "CV", robots: { index: false } };

const heading = "mt-3.5 mb-1.5 border-b border-[#c9cfe6] pb-0.5 text-[12.5pt] font-semibold text-[#2440d8]";

export default function CvPage() {
  const { contacts, education } = profile;
  return (
    <main className="mx-auto max-w-[186mm] bg-white text-[9.3pt] leading-[1.38] text-[#12152a]">
      <style>{`@page{size:A4;margin:12mm}html,body{background:#fff!important}`}</style>
      <h1 className="text-[21pt] leading-tight font-semibold">{profile.name}</h1>
      <p className="text-[11.5pt] font-medium text-[#2440d8]">{profile.role.join(" | ")}</p>
      <p className="mt-1">
        {profile.location}
        {contacts.map((contact) => (
          <span key={contact.kind}>
            {" · "}
            <a href={contact.href}>{contact.text}</a>
          </span>
        ))}
      </p>

      <p className="mt-3">
        {profile.summary}
      </p>

      <h2 className={heading}>Experience</h2>
      {experience.map((role) => (
        <section key={role.company + role.period} className="mb-2.5 break-inside-avoid">
          <h3 className="flex justify-between text-[10pt] font-semibold">
            <span>
              {role.title} · <span className="text-[#2440d8]">{role.company}</span>
            </span>
            <span className="text-[9.3pt] font-normal text-[#51566d]">{role.period}</span>
          </h3>
          <p>
            <Rich text={role.summary} />
          </p>
          {role.points && (
            <ul className="list-disc pl-4">
              {role.points.map((point) => (
                <li key={point}>
                  <Rich text={point} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2 className={heading}>Education</h2>
      <p className="flex justify-between font-medium">
        <span>
          {education.school}, {education.degree}
        </span>
        <span className="font-normal text-[#51566d]">{education.years}</span>
      </p>
      <p>{education.notes.join(". ")}.</p>

      <h2 className={heading}>Skills and languages</h2>
      {profile.skills.map((skill) => (
        <p key={skill.group}>
          <span className="font-medium">{skill.group}:</span> {skill.items.join(", ")}
        </p>
      ))}
      <p>
        <span className="font-medium">Languages:</span>{" "}
        {profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}
      </p>
    </main>
  );
}
