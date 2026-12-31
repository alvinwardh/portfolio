import type { Details as Content } from "@/content/case-studies";

type Props = { figure?: string; title: string; meta?: string[]; tint: string; content: Content };

// What a popup shows, for both case studies and finished projects.
export function Details({ figure, title, meta = [], tint, content }: Props) {
  return (
    <>
      <div className={`p-6 pr-18 min-[861px]:p-9 min-[861px]:pr-20 ${tint}`}>
        <h2 className="font-semibold tracking-tight">
          {figure && <span className="mb-2 block text-[clamp(40px,6vw,60px)] leading-none text-(--hue)">{figure}</span>}
          <span className="block text-[clamp(21px,3vw,27px)] leading-tight text-balance">{title}</span>
        </h2>
        {meta.map((line) => (
          <p key={line} className="mt-1 text-[15px] first-of-type:mt-3">{line}</p>
        ))}
      </div>
      <div className="p-6 min-[861px]:p-9">
        <p className="text-lg leading-normal font-medium">{content.summary}</p>
        {content.sections.map((section) => (
          <section key={section.heading} className="mt-6">
            <h3 className="text-lg font-semibold text-accent">{section.heading}</h3>
            {section.body.map((text) => (
              <p key={text} className="mt-1.5">{text}</p>
            ))}
          </section>
        ))}
        {content.results && (
          <section className="mt-7 border-t border-line pt-6">
            <h3 className="text-lg font-semibold text-accent">Results</h3>
            <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-5">
              {content.results.map((result) => (
                <div key={result.label} className="flex max-w-[220px] flex-col-reverse justify-end">
                  <dt className="mt-1 text-muted">{result.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight">{result.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </>
  );
}
