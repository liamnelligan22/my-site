import { GitHubIcon, LinkedInIcon, MailIcon, LinkCard } from '../components.jsx'

export default function Contact() {
  return (
    <main className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-1 text-2xl font-bold tracking-tight text-slate-900">Contact</h1>
        <p className="mb-8 text-slate-500">Feel free to reach out through any of the channels below.</p>
        <div className="flex flex-col gap-3">
          <LinkCard
            href="mailto:lnelligan@mba2027.hbs.edu"
            icon={<MailIcon className="h-5 w-5" />}
            label="Email"
            description="lnelligan@mba2027.hbs.edu"
          />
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
        </div>
      </div>
    </main>
  )
}
