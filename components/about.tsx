import Image from "next/image";
import SectionHead from "./section-head";
import { about, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="frame py-24 md:py-36">
      <SectionHead id="about-title" index="01" label="About" title={"Code that runs,\nnot just compiles."} />

      <div className="grid gap-12 md:grid-cols-12">
        <figure className="md:col-span-3" data-reveal>
          <div className="relative aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-2xl border border-edge">
            <Image
              src="/images/profile.webp"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width: 768px) 16rem, 60vw"
              className="object-cover grayscale"
            />
          </div>
          <figcaption className="tag mt-3">{profile.college}</figcaption>
        </figure>

        <div className="md:col-span-9">
          <p data-reveal className="max-w-3xl text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-tight">
            {about.lead}
          </p>
          <div className="mt-10 grid gap-6 text-dim md:grid-cols-2 lg:max-w-4xl">
            {about.body.map((p) => (
              <p key={p.slice(0, 16)} data-reveal className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div data-reveal className="mt-12 rounded-2xl border border-edge bg-raised p-6">
            <h3 className="tag mb-4">Right now</h3>
            <ul className="space-y-2 text-dim">
              <li>→ Getting deeper into Java and object-oriented design</li>
              <li>→ Finishing my final year of B.E. CSE</li>
              <li>→ Looking for an internship or entry-level software role</li>
            </ul>
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-edge sm:grid-cols-4">
            {about.facts.map((f) => (
              <div key={f.label} data-reveal className="border-b border-edge py-5 pr-4 sm:border-b-0">
                <dt className="tag">{f.label}</dt>
                <dd className="mt-2 text-2xl font-medium tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
