import { getPortfolioContent } from '@/lib/content';
import { buildPublicPortfolio, type SectionCardData } from '@/lib/portfolioView';

export const dynamic = 'force-dynamic';

type SectionCardProps = SectionCardData;

function SectionTitle({
  small,
  title,
  description,
}: {
  small: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-[#ECDFD2]">
        {small}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#CCCACC]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function SectionCard({ title, subtitle, meta, description }: SectionCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#213885] p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      {subtitle ? (
        <p className="mt-2 font-semibold text-[#ECDFD2]">{subtitle}</p>
      ) : null}
      {meta ? <p className="mt-1 text-sm text-[#CCCACC]">{meta}</p> : null}
      {description ? (
        <p className="mt-4 text-sm leading-7 text-[#CCCACC]">{description}</p>
      ) : null}
    </div>
  );
}

export default async function HomePage() {
  const records = await getPortfolioContent();
  const portfolio = buildPublicPortfolio(records);

  return (
    <main className="min-h-screen bg-[#081849] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(95,52,117,0.38),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(137,49,114,0.28),_transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
          <nav className="mb-16 flex flex-wrap items-center justify-between gap-4">
            <div className="text-2xl font-black tracking-tight text-[#ECDFD2] sm:text-3xl lg:text-5xl">
              {portfolio.name}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#CCCACC]">
              <a href="#about" className="transition hover:text-white">
                About
              </a>
              <a href="#education" className="transition hover:text-white">
                Education
              </a>
              <a href="#projects" className="transition hover:text-white">
                Projects
              </a>
              <a href="#experience" className="transition hover:text-white">
                Experience
              </a>
              <a href="#contact" className="transition hover:text-white">
                Contact
              </a>
            </div>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-[#ECDFD2]">
                Scholarship & Higher Studies Portfolio
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Building a credible academic identity for{" "}
                <span className="text-[#ECDFD2]">research</span>,{" "}
                <span className="text-[#893172]">scholarship</span>, and global
                higher studies.
              </h1>

              <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-[#CCCACC]">
                {portfolio.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full bg-[#893172] px-6 py-3 font-semibold text-white transition hover:bg-[#5F3475]"
                >
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-[#213885]"
                >
                  View Projects
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-2xl font-black text-white">01</p>
                  <p className="mt-2 text-sm text-[#CCCACC]">
                    Research-focused profile development
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-2xl font-black text-white">02</p>
                  <p className="mt-2 text-sm text-[#CCCACC]">
                    Leadership and initiative-driven experience
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-2xl font-black text-white">03</p>
                  <p className="mt-2 text-sm text-[#CCCACC]">
                    Scholarship-ready academic positioning
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#213885] via-[#5F3475] to-[#893172] opacity-70 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <img
                    src={portfolio.image}
                    alt={portfolio.name}
                    className="h-[460px] w-full rounded-[1.5rem] object-cover"
                  />

                  <div className="mt-4 rounded-2xl bg-[#081849]/80 p-4">
                    <h3 className="text-xl font-bold text-white">
                      {portfolio.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#ECDFD2]">
                      {portfolio.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <SectionTitle
          small="About"
          title="A portfolio designed for professors, scholarship committees, and global academic opportunities"
          description="This section should clearly position your motivation, discipline, research curiosity, and long-term academic direction."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-base leading-8 text-[#CCCACC]">
              {portfolio.about}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#5F3475] p-8">
            <h3 className="text-xl font-bold text-white">Quick Info</h3>
            <div className="mt-5 space-y-4 text-sm text-[#ECDFD2]">
              <div>
                <span className="font-semibold text-white">Location:</span>{" "}
                {portfolio.location}
              </div>
              <div>
                <span className="font-semibold text-white">Email:</span>{" "}
                {portfolio.email}
              </div>
              <div>
                <span className="font-semibold text-white">Phone:</span>{" "}
                {portfolio.phone}
              </div>
              <div>
                <span className="font-semibold text-white">Focus:</span> Higher
                studies, scholarship preparation, academic branding
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="education"
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12"
      >
        <SectionTitle
          small="Education"
          title="Academic foundation"
          description="Use this section to present your degree, institutional context, CGPA, coursework, and areas of academic seriousness."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {portfolio.education.map((item, index) => (
            <SectionCard
              key={index}
              title={item.title}
              subtitle={item.subtitle}
              meta={item.meta}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12"
      >
        <SectionTitle
          small="Projects"
          title="Projects that make you look serious to professors"
          description="This is one of the most important sections. Add research projects, design projects, simulation projects, hardware work, and measurable outputs."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {portfolio.projects.map((item, index) => (
            <SectionCard
              key={index}
              title={item.title}
              subtitle={item.subtitle}
              meta={item.meta}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12"
      >
        <SectionTitle
          small="Experience"
          title="Leadership, involvement, and initiative"
          description="Even when experience is not fully research-based, strong presentation of responsibility, consistency, and collaboration adds value."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {portfolio.experience.map((item, index) => (
            <SectionCard
              key={index}
              title={item.title}
              subtitle={item.subtitle}
              meta={item.meta}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#213885] p-8">
            <SectionTitle
              small="Research Interest"
              title="Potential research directions"
              description="Replace these with your real interests."
            />
            <div className="flex flex-wrap gap-3">
              {portfolio.researchInterests.map((item, index) => (
                <span
                  key={index}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-[#ECDFD2]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <SectionTitle
              small="Achievements"
              title="Proof of momentum"
              description="Use only real and verifiable achievements."
            />
            <div className="space-y-4">
              {portfolio.achievements.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-[#081849]/70 p-4 text-sm leading-7 text-[#CCCACC]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <SectionTitle
              small="Skills"
              title="Technical and professional strengths"
            />
            <div className="flex flex-wrap gap-3">
              {portfolio.skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full bg-[#5F3475] px-4 py-2 text-sm font-semibold text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#893172] p-8">
            <SectionTitle
              small="Languages"
              title="Communication ability"
              description="Language clarity matters for SOPs, research communication, and interviews."
            />
            <div className="flex flex-wrap gap-3">
              {portfolio.languages.map((language, index) => (
                <span
                  key={index}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#213885] via-[#5F3475] to-[#893172] p-8 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#ECDFD2]">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Ready for higher studies, scholarship applications, and academic networking
            </h2>
            <p className="mt-5 text-base leading-8 text-[#ECDFD2]">
              Contact details are loaded from the contact section in the admin
              panel (phone, email, address in metadata JSON).
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${portfolio.email}`}
                className="rounded-full bg-white px-6 py-3 font-semibold text-[#081849] transition hover:scale-[1.02]"
              >
                Email Me
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-[#ECDFD2]">Email</p>
                <p className="mt-2 font-semibold text-white">
                  {portfolio.email}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-[#ECDFD2]">Phone</p>
                <p className="mt-2 font-semibold text-white">
                  {portfolio.phone}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-[#ECDFD2]">Location</p>
                <p className="mt-2 font-semibold text-white">
                  {portfolio.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-[#CCCACC] sm:px-10 lg:px-12">
          © {new Date().getFullYear()} {portfolio.name}. Built with Next.js,
          styled for scholarship-focused academic presentation.
        </div>
      </footer>
    </main>
  );
}