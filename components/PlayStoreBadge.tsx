const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.raimonvibe.wonders'

const BADGE_SRC =
  'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'

/**
 * Google's official badge, 80px tall from the `sm` breakpoint up and slightly
 * smaller on phones. The intrinsic width and height reserve its space while it
 * loads, so the page below doesn't jump.
 */
export default function PlayStoreBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block max-w-full rounded-lg ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BADGE_SRC}
        alt="Get it on Google Play"
        width={646}
        height={250}
        className="block h-auto w-44 max-w-full sm:w-[207px]"
      />
    </a>
  )
}
