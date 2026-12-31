import { Coffee, MapPin } from "lucide-react";
import { Contacts } from "@/components/contacts";
import { Fidget } from "@/components/fidget";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer id="contact" className="footer page-x">
      <div className="grid gap-8 min-[861px]:grid-cols-[3fr_2fr] min-[861px]:gap-16">
        <div>
          <h2 className="flex items-center gap-3 text-[clamp(27px,3.2vw,40px)] leading-tight font-semibold tracking-tight">
            <Coffee className="size-[1em] shrink-0" aria-hidden="true" />
            {profile.cta.title}
          </h2>
          <p className="mt-3 max-w-[34em] text-lg text-[#e2e7ff]">{profile.cta.body}</p>
        </div>
        <div>
          <Contacts />
          <p className="contact">
            <MapPin size={18} aria-hidden="true" />
            {profile.location}
          </p>
        </div>
      </div>
      <Fidget />
      <p className="mt-8 text-[15px] text-[#e2e7ff]">© 2026 {profile.name}</p>
    </footer>
  );
}
