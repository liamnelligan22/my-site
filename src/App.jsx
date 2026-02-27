import { GitHubIcon, LinkedInIcon, MailIcon, LinkCard } from './components.jsx'
import Calculator from './Calculator.jsx'
import Map from './Map.jsx'
import photo from './Photo.jfif'

export default function App() {
  return (
    <>
      <header className="bg-slate-900 px-6 py-24 text-center sm:py-32">
        <img
          src={photo}
          alt="Liam Nelligan"
          className="mx-auto h-28 w-28 rounded-full object-cover shadow-2xl ring-2 ring-white/10 sm:h-36 sm:w-36"
        />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Liam Nelligan
        </h1>
        <p className="mt-3 text-lg font-light text-slate-400">Aspiring artist...</p>
      </header>

      <main className="divide-y divide-slate-100">

        <section aria-labelledby="about-heading" className="px-6 py-14">
          <div className="mx-auto max-w-2xl">
            <h2 id="about-heading" className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              About
            </h2>
            <p className="text-base leading-relaxed text-slate-600"></p>
          </div>
        </section>

        <section aria-labelledby="links-heading" className="px-6 py-14">
          <div className="mx-auto max-w-2xl">
            <h2 id="links-heading" className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Links
            </h2>
            <div className="flex flex-col gap-3">
              <LinkCard
                href="https://www.linkedin.com/in/liam-nelligan-a4769bba/"
                icon={<LinkedInIcon className="h-5 w-5" />}
                label="LinkedIn"
                description="Connect with me professionally"
              />
              <LinkCard
                href="https://github.com/yourusername"
                icon={<GitHubIcon className="h-5 w-5" />}
                label="GitHub"
                description="See my projects and code"
              />
              <LinkCard
                href="mailto:lnelligan@mba2027.hbs.edu"
                icon={<MailIcon className="h-5 w-5" />}
                label="Email"
                description="lnelligan@mba2027.hbs.edu"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="map-heading" className="px-6 py-14">
          <div className="mx-auto max-w-2xl">
            <h2 id="map-heading" className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Locations
            </h2>
            <Map />
          </div>
        </section>

        <section aria-labelledby="calculator-heading" className="px-6 py-14">
          <div className="mx-auto max-w-2xl">
            <h2 id="calculator-heading" className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Calculator
            </h2>
            <Calculator />
          </div>
        </section>

      </main>
    </>
  )
}
