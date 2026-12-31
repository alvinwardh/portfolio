import { profile } from "@/content/profile";

export function LanguageBars() {
  return (
    <ul className="space-y-3">
      {profile.languages.map((language) => (
        <li key={language.name}>
          <p className="flex justify-between text-[15px]">
            <span className="font-medium">{language.name}</span>
            <span className="text-muted">{language.level}</span>
          </p>
          <div className={`language-bar ${language.native ? "" : "language-bar-soft"}`} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
