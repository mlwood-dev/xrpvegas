/**
 * Image paths: local assets in public/ (and public/sponsors/).
 * Hero, about, and gallery use local files; speaker avatars still use ui-avatars placeholder.
 */

const UI_AVATARS = 'https://ui-avatars.com/api'

/** Hero background: public/hero-bg.png */
export const heroImage = '/hero-bg.png'

/** About section image: public content image */
export const aboutImage = '/XRPLV23-44.png'

/** Gallery: XRP Las Vegas content images from public */
export const galleryImages: string[] = [
  '/XRPLV23-44.png',
  '/XRPLV23-34-Quincy-Jones-Builder.png',
  '/XRPLV23-42John-Deaton-Policy.png',
]

/** XRP Las Vegas logo (white) for nav and footer */
export const logoWhite = '/XRP-Las-Vegas-Logo-White.png'

/** Speaker avatar URL from name (placeholder when no photo in content). */
export function getSpeakerAvatar(name: string, size = 160): string {
  const encoded = encodeURIComponent(name.trim())
  return `${UI_AVATARS}/?name=${encoded}&size=${size}&background=00649B&color=fff`
}
