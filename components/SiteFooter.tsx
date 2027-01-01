interface SiteFooterProps {
  bookCount?: number
  chapterCount?: number
}

const WEBSITE_URL = 'https://stefan.gift'

// Each tile has the real colour of the site it opens, in both themes.
const SOCIAL_LINKS = [
  {
    href: WEBSITE_URL,
    label: 'Website: stefan.gift',
    icon: 'fas fa-globe',
    // The coral to plum of stefan.gift's own icon
    className: 'bg-linear-to-br from-[#f56a6a] to-[#cc4463]',
  },
  {
    href: 'https://www.linkedin.com/in/stefan-raimon-baudoin/',
    label: 'LinkedIn',
    icon: 'fab fa-linkedin-in',
    className: 'bg-[#0a66c2]',
  },
  {
    href: 'https://x.com/stefan_physics',
    label: 'X',
    icon: 'fa-brands fa-x-twitter',
    className: 'bg-black',
  },
  {
    href: 'https://github.com/stefan123-physics',
    label: 'GitHub',
    icon: 'fab fa-github',
    className: 'bg-[#24292f]',
  },
] as const

export default function SiteFooter({
  bookCount,
  chapterCount,
}: SiteFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      data-read-aloud-ignore
      className="mt-10 border-t border-pine-600/80 dark:border-ocean-700/80 bg-linear-to-b from-transparent to-pine-700/40 dark:to-ocean-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-32 md:pb-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display font-semibold text-lg text-pine-50 dark:text-ocean-50 mb-3">
              The Holy Bible Reader
            </h2>

            {bookCount != null && chapterCount != null && (
              <p className="font-sans text-sm text-pine-300 dark:text-ocean-400">
                World English Bible · {bookCount} Books · {chapterCount} Chapters
              </p>
            )}
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg text-pine-50 dark:text-ocean-50 mb-4">
              Connect with Stefan
            </h2>

            <ul className="flex flex-wrap gap-3 list-none p-0 m-0">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center w-10 h-10 rounded-lg ring-1 ring-white/20 hover:ring-white/70 transition-shadow duration-200 text-white shadow-md [&_i]:text-white ${link.className}`}
                  >
                    <i className={link.icon} aria-hidden="true" />
                    <span className="sr-only">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-pine-600/80 dark:border-ocean-700/80 mt-8 pt-8 text-center">
          <p className="font-sans text-sm text-pine-300 dark:text-ocean-400">
            &copy; {year}{' '}
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pine-100 dark:text-ocean-200 hover:underline"
            >
              Stefan
            </a>
            . MIT License.{' '}
            <a
              href="https://stefan.gift/sites/wonders-and-hope/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pine-100 dark:text-ocean-200 hover:underline"
            >
              Privacy policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}