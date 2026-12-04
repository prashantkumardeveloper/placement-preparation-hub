import { SITE_CONFIG } from "../config/siteConfig";

function ContactSupport() {
  const { developer, support, name } = SITE_CONFIG;

  return (
    <section
      aria-labelledby="contact-support-heading"
      className="mt-14 bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 border-b border-slate-800">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-semibold tracking-wide uppercase">
            {name}
          </span>
          <h2
            id="contact-support-heading"
            className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
          >
            {support.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
            {support.description}
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start lg:self-center px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-sm text-slate-200 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>{developer.credit}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-8">
        {/* Support Email Card */}
        <a
          href={`mailto:${support.email}`}
          className="group flex items-start sm:items-center gap-4 p-5 sm:p-6 rounded-2xl bg-slate-800/60 border border-slate-700/80 hover:border-blue-500/60 hover:bg-slate-800 transition duration-200"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Support Email
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-white group-hover:text-blue-300 transition break-all">
              {support.email}
            </p>
          </div>

          <span className="text-slate-500 group-hover:text-blue-300 group-hover:translate-x-0.5 transition text-lg shrink-0">
            →
          </span>
        </a>

        {/* Support Mobile Card */}
        <a
          href={`tel:${support.phoneHref}`}
          className="group flex items-start sm:items-center gap-4 p-5 sm:p-6 rounded-2xl bg-slate-800/60 border border-slate-700/80 hover:border-emerald-500/60 hover:bg-slate-800 transition duration-200"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Support Mobile
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-white group-hover:text-emerald-300 transition">
              {support.phoneDisplay}
            </p>
          </div>

          <span className="text-slate-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition text-lg shrink-0">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

export default ContactSupport;
