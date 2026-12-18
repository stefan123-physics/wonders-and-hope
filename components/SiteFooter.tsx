interface SiteFooterProps {
  bookCount?: number
  chapterCount?: number
}

const SOCIAL_LINKS = [
  {
    href: 'https://www.linkedin.com/in/stefan-raimon-baudoin/',
    label: 'LinkedIn',
    icon: 'fab fa-linkedin-in',
    className:
      'bg-pine-700 hover:bg-blue-600 dark:bg-blue-900/80 dark:hover:bg-blue-500',
  },
  {
    href: 'https://x.com/stefan_physics',
    label: 'X',
    icon: 'fa-brands fa-x-twitter',
    className:
      'bg-pine-700 hover:bg-blue-500 dark:bg-slate-700 dark:hover:bg-blue-500',
  },
  {
    href: 'https://github.com/stefan123-physics',
    label: 'GitHub',
    icon: 'fab fa-github',
    className:
      'bg-pine-700 hover:bg-neutral-700 dark:bg-neutral-700 dark:hover:bg-neutral-400',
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
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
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
              Connect with Raimon
            </h2>

            <ul className="flex flex-wrap gap-3 list-none p-0 m-0">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200 text-white shadow-md [&_i]:text-white ${link.className}`}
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
              href="https://github.com/stefan123-physics"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pine-100 dark:text-ocean-200 hover:underline"
            >
              stefan123-physics
            </a>
            . MIT License.
          </p>
        </div>
      </div>
    </footer>
  )
}